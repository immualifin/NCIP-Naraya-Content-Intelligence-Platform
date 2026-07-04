import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { apiSuccess, apiOk, apiError, delay } from "@/lib/api-helpers";
import { requireAuth, AuthError, NotFoundError } from "@/lib/dal";
import { publishJob } from "@/db/schema/publishing";
import { eq } from "drizzle-orm";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth();
    await delay(150);

    const { id } = await params;
    const [job] = await db.select().from(publishJob).where(eq(publishJob.id, id));

    if (!job) throw new NotFoundError("Publish job not found");

    return apiSuccess(job);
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

    const updateData: Record<string, unknown> = {};
    if (body.status !== undefined) updateData.status = body.status;
    if (body.url !== undefined) updateData.url = body.url;
    if (body.error !== undefined) updateData.error = body.error;

    if (body.status === "published" && !body.publishedAt) {
      updateData.publishedAt = new Date();
    }

    const [updated] = await db
      .update(publishJob)
      .set(updateData as any)
      .where(eq(publishJob.id, id))
      .returning();

    if (!updated) throw new NotFoundError("Publish job not found");

    return apiOk(updated, "Publish job updated");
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
      .delete(publishJob)
      .where(eq(publishJob.id, id))
      .returning();

    if (!deleted) throw new NotFoundError("Publish job not found");

    return apiOk(null, "Deleted");
  } catch (error) {
    if (error instanceof AuthError) return apiError("Unauthorized", 401);
    if (error instanceof NotFoundError) return apiError("Not found", 404);
    return apiError("Internal server error");
  }
}
