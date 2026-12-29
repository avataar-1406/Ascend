import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { profiles, sessions, userSettings, users } from "@/db/schema";

export const SESSION_COOKIE = "ascend_session";
const SESSION_DAYS = 30;

export const OWNER_EMAIL = (process.env.OWNER_EMAIL ?? "ansh@ascend.os").toLowerCase();
export const OWNER_DEFAULT_PASSWORD = process.env.OWNER_PASSWORD ?? "ascend-2027";

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const key = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${key}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, key] = stored.split(":");
  if (!salt || !key) return false;
  try {
    const derived = scryptSync(password, salt, 64);
    const expected = Buffer.from(key, "hex");
    return expected.length === derived.length && timingSafeEqual(expected, derived);
  } catch {
    return false;
  }
}

export function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

export async function createSession(userId: string): Promise<void> {
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 86400000);
  await db.insert(sessions).values({ userId, tokenHash: sha256(token), expiresAt });
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    // Set COOKIE_SECURE=true when serving ASCEND behind HTTPS.
    secure: process.env.COOKIE_SECURE === "true",
    path: "/",
    expires: expiresAt,
  });
}

export async function destroySession(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await db.delete(sessions).where(eq(sessions.tokenHash, sha256(token)));
  jar.delete(SESSION_COOKIE);
}

export type SessionUser = {
  id: string;
  email: string;
  name: string;
};

/**
 * ASCEND runs as an open, single-owner personal workspace. No cookie, login
 * form or session lookup is required; every module resolves the same owner.
 * ASCEND_WORKSPACE_EMAIL can point a private deployment at another provisioned
 * workspace without changing application code.
 */
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const workspaceEmail = (process.env.ASCEND_WORKSPACE_EMAIL ?? OWNER_EMAIL).trim().toLowerCase();
  const selected = await db
    .select({ id: users.id, email: users.email, name: users.name })
    .from(users)
    .where(eq(users.email, workspaceEmail))
    .limit(1);
  if (selected[0]) return selected[0];

  const fallback = await db
    .select({ id: users.id, email: users.email, name: users.name })
    .from(users)
    .orderBy(users.createdAt)
    .limit(1);
  return fallback[0] ?? null;
});

export async function requireUser(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) throw new Error("ASCEND workspace has not been provisioned yet.");
  return user;
}

export const getProfile = cache(async (userId: string) => {
  const rows = await db.select().from(profiles).where(eq(profiles.userId, userId)).limit(1);
  return rows[0] ?? null;
});

export const getSettings = cache(async (userId: string) => {
  const rows = await db.select().from(userSettings).where(eq(userSettings.userId, userId)).limit(1);
  return rows[0] ?? null;
});
