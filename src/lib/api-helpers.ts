import { NextResponse } from "next/server";

export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

/**
 * Wrap a Drizzle select query with limit/offset pagination.
 * Uses a loose type constraint to work with all Drizzle query builders.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function withPagination<T extends { limit(n: number): any; offset(n: number): any }>(
  qb: T,
  params: PaginationParams = {}
): T {
  const page = Math.max(1, params.page ?? 1);
  const pageSize = Math.min(100, Math.max(1, params.pageSize ?? 10));
  const offset = (page - 1) * pageSize;
  return qb.limit(pageSize).offset(offset);
}

/**
 * Build a standardized pagination result from a total count and query params.
 */
export function buildPagination(total: number, params: PaginationParams) {
  const page = Math.max(1, params.page ?? 1);
  const pageSize = Math.min(100, Math.max(1, params.pageSize ?? 10));
  return {
    page,
    pageSize,
    total,
    totalPages: Math.ceil(total / pageSize),
  };
}

/**
 * Standard success response envelope matching the existing mock API format.
 */
export function apiSuccess<T>(
  data: T,
  pagination?: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  }
) {
  return NextResponse.json({
    status: "success" as const,
    data,
    ...(pagination ? { pagination } : {}),
    timestamp: new Date().toISOString(),
  });
}

/**
 * Standard success response for single-item mutations (POST/PUT).
 */
export function apiCreated<T>(data: T, message?: string) {
  return NextResponse.json(
    {
      status: "success" as const,
      data,
      ...(message ? { message } : {}),
      timestamp: new Date().toISOString(),
    },
    { status: 201 }
  );
}

/**
 * Standard success with custom status (e.g. for DELETE).
 */
export function apiOk<T>(data: T, message?: string) {
  return NextResponse.json({
    status: "success" as const,
    data,
    ...(message ? { message } : {}),
    timestamp: new Date().toISOString(),
  });
}

/**
 * Standard error response.
 */
export function apiError(message: string, status = 500) {
  return NextResponse.json(
    {
      status: "error" as const,
      message,
      timestamp: new Date().toISOString(),
    },
    { status }
  );
}

/**
 * Simulated delay for UX smoothness (kept smaller than mock version).
 */
export function delay(ms = 150) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
