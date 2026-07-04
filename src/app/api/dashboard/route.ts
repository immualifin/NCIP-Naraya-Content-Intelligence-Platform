import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import {
  apiSuccess,
  apiError,
  delay,
} from "@/lib/api-helpers";
import { requireAuth, AuthError, NotFoundError } from "@/lib/dal";
import { article } from "@/db/schema/articles";
import { analyticsArticlePerformance } from "@/db/schema/analytics";
import { eq, desc, count, sql } from "drizzle-orm";

export async function GET() {
  try {
    await delay(150);
    await requireAuth();

    // ── Stats ──

    const [{ totalArticles }] = await db
      .select({ totalArticles: count() })
      .from(article);

    const [{ publishedCount }] = await db
      .select({ publishedCount: count() })
      .from(article)
      .where(eq(article.status, "published"));

    const [{ draftCount }] = await db
      .select({ draftCount: count() })
      .from(article)
      .where(eq(article.status, "draft"));

    const [{ reviewCount }] = await db
      .select({ reviewCount: count() })
      .from(article)
      .where(eq(article.status, "review"));

    const [{ avgGeoScore }] = await db
      .select({
        avgGeoScore: sql<number>`COALESCE(ROUND(AVG(${article.geoScore})), 0)`,
      })
      .from(article);

    const [{ totalTraffic }] = await db
      .select({
        totalTraffic: sql<number>`COALESCE(SUM(${analyticsArticlePerformance.traffic}), 0)`,
      })
      .from(analyticsArticlePerformance);

    // ── Activity — 10 most recently updated articles ──

    const activity = await db
      .select({
        id: article.id,
        title: article.title,
        status: article.status,
        updatedAt: article.updatedAt,
      })
      .from(article)
      .orderBy(desc(article.updatedAt))
      .limit(10);

    // ── Pipeline — articles grouped by status ──

    const pipelineData = await db
      .select({
        status: article.status,
        count: count(),
      })
      .from(article)
      .groupBy(article.status);

    const pipeline = pipelineData.map((row) => ({
      status: row.status,
      count: row.count,
    }));

    const stats = {
      totalArticles,
      articlesThisMonth: publishedCount,
      avgGeoScore,
      totalKeywords: 0,
      publishedArticles: publishedCount,
      draftArticles: draftCount,
      reviewArticles: reviewCount,
      totalTraffic,
    };

    return apiSuccess({
      stats,
      activity,
      pipeline,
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
