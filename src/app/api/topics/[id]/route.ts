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
import { topic } from "@/db/schema/topics";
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
      .from(topic)
      .where(and(eq(topic.id, id), eq(topic.userId, session.user.id)));

    if (!result) throw new NotFoundError("Topic not found");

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

    // Auto-generate slug from title if title changed and no explicit slug
    let slug = body.slug;
    if (body.title && !slug) {
      slug = body.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    }

    // Parse comma-separated secondary keywords if provided as a string
    const secondaryKeywords =
      body.secondaryKeywords !== undefined
        ? typeof body.secondaryKeywords === "string"
          ? body.secondaryKeywords
              .split(",")
              .map((s: string) => s.trim())
              .filter(Boolean)
          : body.secondaryKeywords
        : undefined;

    const [updated] = await db
      .update(topic)
      .set({
        keywordId: body.keywordId,
        keywordName: body.keywordName,
        title: body.title,
        slug,
        primaryKeyword: body.primaryKeyword,
        secondaryKeywords,
        intent: body.intent,
        targetAudience: body.targetAudience,
        readingTime: body.readingTime,
        cta: body.cta,
        status: body.status,
        updatedAt: new Date(),
      })
      .where(and(eq(topic.id, id), eq(topic.userId, session.user.id)))
      .returning();

    if (!updated) throw new NotFoundError("Topic not found");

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
      .delete(topic)
      .where(and(eq(topic.id, id), eq(topic.userId, session.user.id)))
      .returning();

    if (!deleted) throw new NotFoundError("Topic not found");

    return apiOk(null, "Deleted");
  } catch (error) {
    if (error instanceof AuthError) return apiError(error.message, 401);
    if (error instanceof NotFoundError) return apiError(error.message, 404);
    return apiError("Internal server error", 500);
  }
}
