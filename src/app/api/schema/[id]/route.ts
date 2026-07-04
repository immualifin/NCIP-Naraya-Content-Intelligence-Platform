import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { apiSuccess, apiOk, apiError, delay } from "@/lib/api-helpers";
import { requireAuth, AuthError, NotFoundError } from "@/lib/dal";
import { schemaDocument } from "@/db/schema/optimization";
import { eq } from "drizzle-orm";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth();
    await delay(150);

    const { id } = await params;
    const [doc] = await db.select().from(schemaDocument).where(eq(schemaDocument.id, id));

    if (!doc) throw new NotFoundError("Schema document not found");

    return apiSuccess(doc);
  } catch (error) {
    if (error instanceof AuthError) return apiError("Unauthorized", 401);
    if (error instanceof NotFoundError) return apiError("Not found", 404);
    return apiError("Internal server error");
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth();
    await delay(150);

    const { id } = await params;
    const body = await request.json();

    const [updated] = await db
      .update(schemaDocument)
      .set({
        articleId: body.articleId ?? null,
        type: body.type,
        jsonLd: body.jsonLd,
        isValid: body.isValid ?? false,
      })
      .where(eq(schemaDocument.id, id))
      .returning();

    if (!updated) throw new NotFoundError("Schema document not found");

    return apiOk(updated, "Schema document updated");
  } catch (error) {
    if (error instanceof AuthError) return apiError("Unauthorized", 401);
    if (error instanceof NotFoundError) return apiError("Not found", 404);
    return apiError("Internal server error");
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth();
    await delay(150);

    const { id } = await params;
    const [deleted] = await db
      .delete(schemaDocument)
      .where(eq(schemaDocument.id, id))
      .returning();

    if (!deleted) throw new NotFoundError("Schema document not found");

    return apiOk(null, "Deleted");
  } catch (error) {
    if (error instanceof AuthError) return apiError("Unauthorized", 401);
    if (error instanceof NotFoundError) return apiError("Not found", 404);
    return apiError("Internal server error");
  }
}
