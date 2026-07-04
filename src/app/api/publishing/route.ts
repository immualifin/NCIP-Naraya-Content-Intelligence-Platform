import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { apiSuccess, apiCreated, apiError, withPagination, buildPagination, delay } from "@/lib/api-helpers";
import { requireAuth, AuthError, NotFoundError } from "@/lib/dal";
import { publishJob } from "@/db/schema/publishing";
import { eq, desc, count } from "drizzle-orm";
import { randomUUID } from "crypto";

export async function GET(request: NextRequest) {
  try {
    await requireAuth();
    await delay(150);

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const pageSize = parseInt(searchParams.get("pageSize") || "10");

    const query = db.select().from(publishJob).orderBy(desc(publishJob.createdAt));
    const items = await withPagination(query, { page, pageSize });

    const [totalResult] = await db.select({ count: count() }).from(publishJob);
    const pagination = buildPagination(totalResult.count, { page, pageSize });

    return apiSuccess(items, pagination);
  } catch (error) {
    if (error instanceof AuthError) return apiError("Unauthorized", 401);
    if (error instanceof NotFoundError) return apiError("Not found", 404);
    return apiError("Internal server error");
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await requireAuth();
    await delay(150);

    const body = await request.json();
    const [newJob] = await db
      .insert(publishJob)
      .values({
        id: randomUUID(),
        articleId: body.articleId,
        articleTitle: body.articleTitle || "",
        platform: body.platform,
        status: body.status || "pending",
        url: body.url ?? null,
        error: body.error ?? null,
        userId: session.user.id,
      })
      .returning();

    return apiCreated(newJob, "Publishing started");
  } catch (error) {
    if (error instanceof AuthError) return apiError("Unauthorized", 401);
    return apiError("Internal server error");
  }
}
