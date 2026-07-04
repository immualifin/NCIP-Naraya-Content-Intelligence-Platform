import "server-only";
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
import { requireAuth, AuthError } from "@/lib/dal";
import { topic } from "@/db/schema/topics";
import { count, eq, ilike, or, and, desc, type SQL } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    await delay(150);
    const session = await requireAuth();
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status") || "";
    const page = parseInt(searchParams.get("page") || "1");
    const pageSize = parseInt(searchParams.get("pageSize") || "10");

    const conditions: SQL[] = [eq(topic.userId, session.user.id)];

    if (status) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      conditions.push(eq(topic.status as any, status));
    }
    if (search) {
      conditions.push(
        or(
          ilike(topic.title, `%${search}%`),
          ilike(topic.primaryKeyword, `%${search}%`)
        ) as SQL
      );
    }

    const where = conditions.length > 0 ? and(...conditions) : undefined;

    const [totalResult] = await db
      .select({ count: count() })
      .from(topic)
      .where(where);
    const total = Number(totalResult.count);

    const data = await withPagination(
      db
        .select()
        .from(topic)
        .where(where)
        .orderBy(desc(topic.updatedAt)),
      { page, pageSize }
    );

    return apiSuccess(data, buildPagination(total, { page, pageSize }));
  } catch (error) {
    if (error instanceof AuthError) return apiError(error.message, 401);
    return apiError("Internal server error", 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    await delay(150);
    const session = await requireAuth();
    const body = await request.json();

    // Parse comma-separated secondary keywords into an array
    const secondaryKeywords =
      typeof body.secondaryKeywords === "string"
        ? body.secondaryKeywords
            .split(",")
            .map((s: string) => s.trim())
            .filter(Boolean)
        : body.secondaryKeywords ?? [];

    // Auto-generate slug from title if not provided
    const slug =
      body.slug ||
      body.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const [newTopic] = await db
      .insert(topic)
      .values({
        id: crypto.randomUUID(),
        keywordId: body.keywordId || null,
        keywordName: body.keywordName,
        title: body.title,
        slug,
        primaryKeyword: body.primaryKeyword,
        secondaryKeywords,
        intent: body.intent ?? "informational",
        targetAudience: body.targetAudience ?? "",
        readingTime: body.readingTime ?? 0,
        cta: body.cta ?? "",
        status: body.status ?? "planned",
        userId: session.user.id,
      })
      .returning();

    return apiCreated(newTopic);
  } catch (error) {
    if (error instanceof AuthError) return apiError(error.message, 401);
    return apiError("Internal server error", 500);
  }
}
