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
import { outline } from "@/db/schema/outlines";
import { count, eq, desc } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    await delay(150);
    const session = await requireAuth();
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const pageSize = parseInt(searchParams.get("pageSize") || "10");

    const where = eq(outline.userId, session.user.id);

    const [totalResult] = await db
      .select({ count: count() })
      .from(outline)
      .where(where);
    const total = Number(totalResult.count);

    const data = await withPagination(
      db
        .select()
        .from(outline)
        .where(where)
        .orderBy(desc(outline.createdAt)),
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

    const [newOutline] = await db
      .insert(outline)
      .values({
        id: crypto.randomUUID(),
        topicId: body.topicId || null,
        topicTitle: body.topicTitle,
        title: body.title,
        introduction: body.introduction ?? "",
        sections: body.sections ?? [],
        faq: body.faq ?? [],
        summary: body.summary ?? "",
        status: body.status ?? "draft",
        userId: session.user.id,
      })
      .returning();

    return apiCreated(newOutline);
  } catch (error) {
    if (error instanceof AuthError) return apiError(error.message, 401);
    return apiError("Internal server error", 500);
  }
}
