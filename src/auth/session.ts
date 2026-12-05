export const SESSION_TTL_MS = 30 * 60 * 1000;

export interface Session {
  userId: string;
  /** Epoch milliseconds. */
  createdAt: number;
  /** Epoch milliseconds. The session is expired from this instant onward. */
  expiresAt: number;
}

export type SessionValidationResult =
  | { valid: true; session: Session }
  | { valid: false; reason: "missing" | "expired" };

export function createSession(userId: string, now: number = Date.now()): Session {
  return { userId, createdAt: now, expiresAt: now + SESSION_TTL_MS };
}

export function isSessionExpired(session: Session, now: number = Date.now()): boolean {
  // A corrupted expiresAt (NaN or Infinity) must fail closed rather than never expire.
  if (!Number.isFinite(session.expiresAt)) {
    return true;
  }
  return now >= session.expiresAt;
}

export function validateSession(
  session: Session | null | undefined,
  now: number = Date.now(),
): SessionValidationResult {
  if (session === null || session === undefined) {
    return { valid: false, reason: "missing" };
  }
  if (isSessionExpired(session, now)) {
    return { valid: false, reason: "expired" };
  }
  return { valid: true, session };
}
