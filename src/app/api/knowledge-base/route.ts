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
import { requireAuth, AuthError, NotFoundError } from "@/lib/dal";
import { knowledgeBaseEntry, kbVersion } from "@/db/schema/knowledge-base";
import { eq, ilike, or, and, desc, count } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    await delay(150);
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const type = searchParams.get("type") || "";
    const page = parseInt(searchParams.get("page") || "1");
    const pageSize = parseInt(searchParams.get("pageSize") || "10");

    const conditions: ReturnType<typeof and>[] = [];

    if (search) {
      conditions.push(
        or(
          ilike(knowledgeBaseEntry.title, `%${search}%`),
          ilike(knowledgeBaseEntry.content, `%${search}%`)
        )
      );
    }

    if (type) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      conditions.push(eq(knowledgeBaseEntry.type as any, type));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const [totalResult] = await db
      .select({ total: count() })
      .from(knowledgeBaseEntry)
      .where(whereClause);

    const data = await withPagination(
      db
        .select()
        .from(knowledgeBaseEntry)
        .where(whereClause)
        .orderBy(desc(knowledgeBaseEntry.updatedAt)),
      { page, pageSize }
    );

    return apiSuccess(data, buildPagination(totalResult.total, { page, pageSize }));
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

export async function POST(request: NextRequest) {
  try {
    await delay(150);
    const session = await requireAuth();
    const body = await request.json();

    const createdBy = session.user.name || session.user.email;

    const values: Record<string, unknown> = {
      type: body.type,
      title: body.title,
      content: body.content,
      version: 1,
      createdBy,
      userId: session.user.id,
    };

    if (body.embedding !== undefined) {
      values.embedding = body.embedding;
    }

    const [entry] = await db
      .insert(knowledgeBaseEntry)
      .values(values as any)
      .returning();

    await db.insert(kbVersion).values({
      entryId: entry.id,
      version: 1,
      content: body.content,
      createdBy,
    });

    return apiCreated(entry);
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
