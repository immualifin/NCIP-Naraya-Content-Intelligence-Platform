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
import { outline } from "@/db/schema/outlines";
import { eq, and } from "drizzle-orm";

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
      .from(outline)
      .where(and(eq(outline.id, id), eq(outline.userId, session.user.id)));

    if (!result) throw new NotFoundError("Outline not found");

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
      .update(outline)
      .set({
        topicId: body.topicId,
        topicTitle: body.topicTitle,
        title: body.title,
        introduction: body.introduction,
        sections: body.sections,
        faq: body.faq,
        summary: body.summary,
        status: body.status,
      })
      .where(and(eq(outline.id, id), eq(outline.userId, session.user.id)))
      .returning();

    if (!updated) throw new NotFoundError("Outline not found");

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
      .delete(outline)
      .where(and(eq(outline.id, id), eq(outline.userId, session.user.id)))
      .returning();

    if (!deleted) throw new NotFoundError("Outline not found");

    return apiOk(null, "Deleted");
  } catch (error) {
    if (error instanceof AuthError) return apiError(error.message, 401);
    if (error instanceof NotFoundError) return apiError(error.message, 404);
    return apiError("Internal server error", 500);
  }
}
