import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import {
  apiSuccess,
  apiOk,
  apiError,
  delay,
} from "@/lib/api-helpers";
import { requireAuth, AuthError, NotFoundError } from "@/lib/dal";
import { article, articleVersion } from "@/db/schema/articles";
import { eq, sql } from "drizzle-orm";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await delay(150);
    const { id } = await params;

    const [found] = await db
      .select()
      .from(article)
      .where(eq(article.id, id));

    if (!found) {
      throw new NotFoundError("Article not found");
    }

    return apiSuccess(found);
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

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await delay(150);
    const session = await requireAuth();
    const { id } = await params;
    const body = await request.json();

    const [existing] = await db
      .select()
      .from(article)
      .where(eq(article.id, id));

    if (!existing) {
      throw new NotFoundError("Article not found");
    }

    const [{ maxVersion }] = await db
      .select({
        maxVersion: sql<number>`COALESCE(MAX(${articleVersion.version}), 0)`,
      })
      .from(articleVersion)
      .where(eq(articleVersion.articleId, id));

    const nextVersion = maxVersion + 1;

    const wordCount =
      body.content !== undefined
        ? body.content.trim()
          ? body.content.trim().split(/\s+/).length
          : 0
        : existing.wordCount;
    const readingTime = Math.ceil(wordCount / 200) * 3;

    const updateData: Record<string, unknown> = {
      ...body,
      updatedAt: new Date(),
    };

    if (body.content !== undefined) {
      updateData.wordCount = wordCount;
      updateData.readingTime = readingTime;
    }

    if (
      body.status === "published" &&
      !existing.publishedAt
    ) {
      updateData.publishedAt = new Date();
    }

    delete updateData.id;

    const [updated] = await db
      .update(article)
      .set(updateData as any)
      .where(eq(article.id, id))
      .returning();

    await db.insert(articleVersion).values({
      articleId: id,
      content: body.content ?? existing.content,
      version: nextVersion,
      userId: session.user.id,
    });

    return apiOk(updated);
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

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await delay(150);
    await requireAuth();
    const { id } = await params;

    const [existing] = await db
      .select()
      .from(article)
      .where(eq(article.id, id));

    if (!existing) {
      throw new NotFoundError("Article not found");
    }

    await db.delete(article).where(eq(article.id, id));

    return apiOk(null, "Deleted");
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
