import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { auth } from "./auth";

// ── Custom Error Classes ──

export class AuthError extends Error {
  constructor(message = "Unauthorized") {
    super(message);
    this.name = "AuthError";
  }
}

export class ForbiddenError extends Error {
  constructor(message = "Forbidden") {
    super(message);
    this.name = "ForbiddenError";
  }
}

export class NotFoundError extends Error {
  constructor(message = "Not found") {
    super(message);
    this.name = "NotFoundError";
  }
}

// ── Role Hierarchy ──

const ROLE_LEVEL: Record<string, number> = {
  admin: 4,
  content_manager: 3,
  marketing: 2,
  ai_agent: 1,
};

// ── Session Helpers ──

/**
 * Get the current session. Returns null if not authenticated.
 */
export const getSession = cache(async () => {
  try {
    const h = await headers();
    return await auth.api.getSession({ headers: h });
  } catch {
    return null;
  }
});

/**
 * Require an authenticated session. Throws AuthError (401) if missing.
 */
export async function requireAuth() {
  const session = await getSession();
  if (!session) throw new AuthError("Unauthorized");
  return session;
}

/**
 * Require the user's role to be in the allowed list. Throws ForbiddenError (403).
 */
export function requireRole(
  userRole: string | undefined,
  allowedRoles: string[]
) {
  if (!userRole || !allowedRoles.includes(userRole)) {
    throw new ForbiddenError(
      `Role "${userRole ?? "none"}" is not allowed. Required: ${allowedRoles.join(", ")}`
    );
  }
}

/**
 * Require a minimum role level. Throws ForbiddenError (403) if insufficient.
 */
export function requireMinRole(
  userRole: string | undefined,
  minimumRole: string
) {
  const userLevel = ROLE_LEVEL[userRole ?? ""] ?? 0;
  const minLevel = ROLE_LEVEL[minimumRole] ?? 0;
  if (userLevel < minLevel) {
    throw new ForbiddenError(
      `Role "${userRole ?? "none"}" is insufficient. Minimum: ${minimumRole}`
    );
  }
}
