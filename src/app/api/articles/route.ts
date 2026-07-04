import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import {
  apiSuccess,
  apiCreated,
  apiError,
  withPagination,
  buildPagination,
  delay,
} from "@/lib/api-helpers";
import { requireAuth, AuthError, NotFoundError } from "@/lib/dal";
import { article } from "@/db/schema/articles";
import { eq, ilike, or, and, desc, count } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    await delay(150);
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status") || "";
    const page = parseInt(searchParams.get("page") || "1");
    const pageSize = parseInt(searchParams.get("pageSize") || "10");

    const conditions: ReturnType<typeof and>[] = [];

    if (search) {
      conditions.push(
        or(
          ilike(article.title, `%${search}%`),
          ilike(article.slug, `%${search}%`)
        )
      );
    }

    if (status) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      conditions.push(eq(article.status as any, status));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const [totalResult] = await db
      .select({ total: count() })
      .from(article)
      .where(whereClause);

    const data = await withPagination(
      db
        .select()
        .from(article)
        .where(whereClause)
        .orderBy(desc(article.updatedAt)),
      { page, pageSize }
    );

    return apiSuccess(data, buildPagination(totalResult.total, { page, pageSize }));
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

export async function POST(request: NextRequest) {
  try {
    await delay(150);
    const session = await requireAuth();
    const body = await request.json();

    const wordCount = body.content
      ? body.content.trim()
        ? body.content.trim().split(/\s+/).length
        : 0
      : 0;
    const readingTime = Math.ceil(wordCount / 200) * 3;

    const [created] = await db
      .insert(article)
      .values({
        title: body.title,
        slug: body.slug,
        content: body.content || "",
        htmlContent: body.htmlContent,
        meta: body.meta,
        faq: body.faq,
        schema: body.schema,
        status: body.status || "draft",
        geoScore: body.geoScore ?? 0,
        seoScore: body.seoScore ?? 0,
        wordCount,
        readingTime,
        topicId: body.topicId,
        outlineId: body.outlineId,
        keywords: body.keywords || [],
        internalLinks: body.internalLinks ?? 0,
        publishedAt:
          body.status === "published"
            ? new Date()
            : body.publishedAt || null,
        userId: session.user.id,
      })
      .returning();

    return apiCreated(created);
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
