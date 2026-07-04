import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { apiSuccess, apiError, withPagination, buildPagination, delay } from "@/lib/api-helpers";
import { requireAuth, AuthError, NotFoundError } from "@/lib/dal";
import { internalLinkResult } from "@/db/schema/optimization";
import { eq, desc, count } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    await requireAuth();
    await delay(150);

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const pageSize = parseInt(searchParams.get("pageSize") || "10");

    const query = db.select().from(internalLinkResult).orderBy(desc(internalLinkResult.analyzedAt));
    const items = await withPagination(query, { page, pageSize });

    const [totalResult] = await db.select({ count: count() }).from(internalLinkResult);
    const pagination = buildPagination(totalResult.count, { page, pageSize });

    return apiSuccess(items, pagination);
  } catch (error) {
    if (error instanceof AuthError) return apiError("Unauthorized", 401);
    if (error instanceof NotFoundError) return apiError("Not found", 404);
    return apiError("Internal server error");
  }
}
