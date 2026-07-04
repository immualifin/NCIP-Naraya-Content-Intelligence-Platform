import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { apiSuccess, apiOk, apiError, delay } from "@/lib/api-helpers";
import { requireAuth, AuthError, NotFoundError } from "@/lib/dal";
import { imageRecord } from "@/db/schema/optimization";
import { eq } from "drizzle-orm";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth();
    await delay(150);

    const { id } = await params;
    const [image] = await db.select().from(imageRecord).where(eq(imageRecord.id, id));

    if (!image) throw new NotFoundError("Image record not found");

    return apiSuccess(image);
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
      .delete(imageRecord)
      .where(eq(imageRecord.id, id))
      .returning();

    if (!deleted) throw new NotFoundError("Image record not found");

    return apiOk(null, "Deleted");
  } catch (error) {
    if (error instanceof AuthError) return apiError("Unauthorized", 401);
    if (error instanceof NotFoundError) return apiError("Not found", 404);
    return apiError("Internal server error");
  }
}
