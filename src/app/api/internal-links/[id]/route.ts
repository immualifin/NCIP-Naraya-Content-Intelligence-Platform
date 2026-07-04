import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { apiSuccess, apiError, delay } from "@/lib/api-helpers";
import { requireAuth, AuthError, NotFoundError } from "@/lib/dal";
import { internalLinkResult } from "@/db/schema/optimization";
import { eq } from "drizzle-orm";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth();
    await delay(150);

    const { id } = await params;
    const [result] = await db.select().from(internalLinkResult).where(eq(internalLinkResult.id, id));

    if (!result) throw new NotFoundError("Internal link result not found");

    return apiSuccess(result);
  } catch (error) {
    if (error instanceof AuthError) return apiError("Unauthorized", 401);
    if (error instanceof NotFoundError) return apiError("Not found", 404);
    return apiError("Internal server error");
  }
}
