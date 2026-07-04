import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import {
  apiSuccess,
  apiError,
  delay,
} from "@/lib/api-helpers";
import { requireAuth, AuthError, NotFoundError } from "@/lib/dal";
import { article } from "@/db/schema/articles";
import {
  analyticsTraffic,
  analyticsArticlePerformance,
  analyticsCitation,
} from "@/db/schema/analytics";
import { eq, desc, asc, count, sql, gte } from "drizzle-orm";

export async function GET() {
  try {
    await delay(150);
    await requireAuth();

    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    // ── Overview ──

    const [{ totalArticles }] = await db
      .select({ totalArticles: count() })
      .from(article);

    const [{ totalTraffic }] = await db
      .select({
        totalTraffic: sql<number>`COALESCE(SUM(${analyticsArticlePerformance.traffic}), 0)`,
      })
      .from(analyticsArticlePerformance);

    const [{ avgGeoScore }] = await db
      .select({
        avgGeoScore: sql<number>`COALESCE(ROUND(AVG(${article.geoScore})), 0)`,
      })
      .from(article);

    const [{ totalCitations }] = await db
      .select({
        totalCitations: sql<number>`COALESCE(SUM(${analyticsCitation.count}), 0)`,
      })
      .from(analyticsCitation);

    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const [{ publishedThisMonth }] = await db
      .select({ publishedThisMonth: count() })
      .from(article)
      .where(
        sql`${article.status} = 'published' AND ${article.publishedAt} >= ${startOfMonth}`
      );

    const overview = {
      totalArticles,
      totalTraffic,
      avgGeoScore,
      totalCitations,
      publishedThisMonth,
      trafficTrend: 0,
      geoScoreTrend: 0,
      citationTrend: 0,
    };

    // ── Traffic — last 30 days ──

    const traffic = await db
      .select()
      .from(analyticsTraffic)
      .where(gte(analyticsTraffic.date, thirtyDaysAgo))
      .orderBy(asc(analyticsTraffic.date));

    // ── Top Articles — by traffic, limit 10 ──

    const topArticles = await db
      .select({
        articleId: analyticsArticlePerformance.articleId,
        articleTitle: analyticsArticlePerformance.articleTitle,
        traffic: analyticsArticlePerformance.traffic,
        avgPosition: analyticsArticlePerformance.avgPosition,
        ctr: analyticsArticlePerformance.ctr,
        geoScore: analyticsArticlePerformance.geoScore,
        citations: analyticsArticlePerformance.citations,
      })
      .from(analyticsArticlePerformance)
      .orderBy(desc(analyticsArticlePerformance.traffic))
      .limit(10);

    // ── Citations — last 30 days ──

    const citations = await db
      .select()
      .from(analyticsCitation)
      .where(gte(analyticsCitation.date, thirtyDaysAgo))
      .orderBy(asc(analyticsCitation.date));

    return apiSuccess({
      overview,
      traffic,
      topArticles,
      citations,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return apiError(error.message, 401);
    }
    if (error instanceof NotFoundError) {
      return apiError(error.message, 404);
    }
    return apiError("Internal server error");
  }
}
