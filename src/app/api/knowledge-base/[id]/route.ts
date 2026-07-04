import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import {
  apiSuccess,
  apiOk,
  apiError,
  delay,
} from "@/lib/api-helpers";
import { requireAuth, AuthError, NotFoundError } from "@/lib/dal";
import { knowledgeBaseEntry, kbVersion } from "@/db/schema/knowledge-base";
import { eq, desc, sql } from "drizzle-orm";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await delay(150);
    const { id } = await params;

    const [entry] = await db
      .select()
      .from(knowledgeBaseEntry)
      .where(eq(knowledgeBaseEntry.id, id));

    if (!entry) {
      throw new NotFoundError("Knowledge base entry not found");
    }

    return apiSuccess(entry);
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

    const [entry] = await db
      .select()
      .from(knowledgeBaseEntry)
      .where(eq(knowledgeBaseEntry.id, id));

    if (!entry) {
      throw new NotFoundError("Knowledge base entry not found");
    }

    const [{ maxVersion }] = await db
      .select({ maxVersion: sql<number>`COALESCE(MAX(${kbVersion.version}), 0)` })
      .from(kbVersion)
      .where(eq(kbVersion.entryId, id));

    const nextVersion = maxVersion + 1;

    const [updated] = await db
      .update(knowledgeBaseEntry)
      .set({
        ...body,
        version: nextVersion,
        updatedAt: new Date(),
      })
      .where(eq(knowledgeBaseEntry.id, id))
      .returning();

    await db.insert(kbVersion).values({
      entryId: id,
      version: nextVersion,
      content: body.content ?? entry.content,
      createdBy: session.user.name || session.user.email,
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

    const [entry] = await db
      .select()
      .from(knowledgeBaseEntry)
      .where(eq(knowledgeBaseEntry.id, id));

    if (!entry) {
      throw new NotFoundError("Knowledge base entry not found");
    }

    await db
      .delete(knowledgeBaseEntry)
      .where(eq(knowledgeBaseEntry.id, id));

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
