import "server-only";
import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import {
  apiSuccess,
  apiOk,
  apiError,
  delay,
} from "@/lib/api-helpers";
import { requireAuth, AuthError, NotFoundError } from "@/lib/dal";
import { keyword } from "@/db/schema/keywords";
import { eq } from "drizzle-orm";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await delay(150);
    const session = await requireAuth();
    const { id } = await params;

    const [result] = await db
      .select()
      .from(keyword)
      .where(eq(keyword.id, id));

    if (!result) throw new NotFoundError("Keyword not found");

    return apiSuccess(result);
  } catch (error) {
    if (error instanceof AuthError) return apiError(error.message, 401);
    if (error instanceof NotFoundError) return apiError(error.message, 404);
    return apiError("Internal server error", 500);
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await delay(150);
    const session = await requireAuth();
    const { id } = await params;
    const body = await request.json();

    const [updated] = await db
      .update(keyword)
      .set({
        keyword: body.keyword,
        cluster: body.cluster,
        volume: body.volume,
        difficulty: body.difficulty,
        intent: body.intent,
        priority: body.priority,
        trend: body.trend,
        source: body.source,
      })
      .where(eq(keyword.id, id))
      .returning();

    if (!updated) throw new NotFoundError("Keyword not found");

    return apiSuccess(updated);
  } catch (error) {
    if (error instanceof AuthError) return apiError(error.message, 401);
    if (error instanceof NotFoundError) return apiError(error.message, 404);
    return apiError("Internal server error", 500);
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await delay(150);
    const session = await requireAuth();
    const { id } = await params;

    const [deleted] = await db
      .delete(keyword)
      .where(eq(keyword.id, id))
      .returning();

    if (!deleted) throw new NotFoundError("Keyword not found");

    return apiOk(null, "Deleted");
  } catch (error) {
    if (error instanceof AuthError) return apiError(error.message, 401);
    if (error instanceof NotFoundError) return apiError(error.message, 404);
    return apiError("Internal server error", 500);
  }
}
