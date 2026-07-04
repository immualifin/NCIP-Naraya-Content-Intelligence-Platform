import "server-only";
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
import { requireAuth, AuthError } from "@/lib/dal";
import { keyword } from "@/db/schema/keywords";
import { count, eq, ilike, or, and, desc, type SQL } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    await delay(150);
    const session = await requireAuth();
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const cluster = searchParams.get("cluster") || "";
    const intent = searchParams.get("intent") || "";
    const priority = searchParams.get("priority") || "";
    const page = parseInt(searchParams.get("page") || "1");
    const pageSize = parseInt(searchParams.get("pageSize") || "20");

    const conditions: SQL[] = [];

    if (cluster) conditions.push(eq(keyword.cluster, cluster));
    if (intent) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      conditions.push(eq(keyword.intent as any, intent));
    }
    if (priority) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      conditions.push(eq(keyword.priority as any, priority));
    }
    if (search) {
      conditions.push(
        or(
          ilike(keyword.keyword, `%${search}%`),
          ilike(keyword.cluster, `%${search}%`)
        ) as SQL
      );
    }

    const where = conditions.length > 0 ? and(...conditions) : undefined;

    const [totalResult] = await db
      .select({ count: count() })
      .from(keyword)
      .where(where);
    const total = Number(totalResult.count);

    const data = await withPagination(
      db
        .select()
        .from(keyword)
        .where(where)
        .orderBy(desc(keyword.volume)),
      { page, pageSize }
    );

    return apiSuccess(data, buildPagination(total, { page, pageSize }));
  } catch (error) {
    if (error instanceof AuthError) return apiError(error.message, 401);
    return apiError("Internal server error", 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    await delay(150);
    const session = await requireAuth();
    const body = await request.json();

    const [newKeyword] = await db
      .insert(keyword)
      .values({
        id: crypto.randomUUID(),
        keyword: body.keyword,
        cluster: body.cluster,
        volume: body.volume ?? 0,
        difficulty: body.difficulty ?? 0,
        intent: body.intent,
        priority: body.priority ?? "medium",
        trend: body.trend ?? "stable",
        source: body.source ?? "google_suggest",
        userId: session.user.id,
      })
      .returning();

    return apiCreated(newKeyword);
  } catch (error) {
    if (error instanceof AuthError) return apiError(error.message, 401);
    return apiError("Internal server error", 500);
  }
}
