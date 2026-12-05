import { describe, expect, it } from "vitest";
import {
  SESSION_TTL_MS,
  createSession,
  isSessionExpired,
  validateSession,
} from "./session.js";

const MINUTE = 60 * 1000;
const START = Date.UTC(2026, 0, 1, 12, 0, 0);

describe("SESSION_TTL_MS", () => {
  it("is 30 minutes", () => {
    expect(SESSION_TTL_MS).toBe(30 * MINUTE);
  });
});

describe("createSession", () => {
  it("sets expiresAt 30 minutes after creation", () => {
    const session = createSession("user-1", START);

    expect(session).toEqual({
      userId: "user-1",
      createdAt: START,
      expiresAt: START + 30 * MINUTE,
    });
  });

  it("uses the current time when no time is given", () => {
    const before = Date.now();
    const session = createSession("user-1");
    const after = Date.now();

    expect(session.createdAt).toBeGreaterThanOrEqual(before);
    expect(session.createdAt).toBeLessThanOrEqual(after);
    expect(session.expiresAt - session.createdAt).toBe(SESSION_TTL_MS);
  });
});

describe("isSessionExpired", () => {
  const session = createSession("user-1", START);

  it("is not expired right after creation", () => {
    expect(isSessionExpired(session, START)).toBe(false);
  });

  it("is not expired one millisecond before 30 minutes", () => {
    expect(isSessionExpired(session, START + 30 * MINUTE - 1)).toBe(false);
  });

  it("is expired at exactly 30 minutes", () => {
    expect(isSessionExpired(session, START + 30 * MINUTE)).toBe(true);
  });

  it("is expired after 30 minutes", () => {
    expect(isSessionExpired(session, START + 31 * MINUTE)).toBe(true);
  });

  it("treats a session with a non-finite expiresAt as expired", () => {
    expect(isSessionExpired({ ...session, expiresAt: Number.NaN }, START)).toBe(true);
    expect(
      isSessionExpired({ ...session, expiresAt: Number.POSITIVE_INFINITY }, START),
    ).toBe(true);
  });

  it("uses the current time when no time is given", () => {
    const fresh = createSession("user-1");
    const stale = createSession("user-1", Date.now() - 31 * MINUTE);

    expect(isSessionExpired(fresh)).toBe(false);
    expect(isSessionExpired(stale)).toBe(true);
  });
});

describe("validateSession", () => {
  const session = createSession("user-1", START);

  it("returns the session when it is still valid", () => {
    expect(validateSession(session, START + 29 * MINUTE)).toEqual({
      valid: true,
      session,
    });
  });

  it("returns an expired reason once 30 minutes have passed", () => {
    expect(validateSession(session, START + 30 * MINUTE)).toEqual({
      valid: false,
      reason: "expired",
    });
  });

  it("returns a missing reason when there is no session", () => {
    expect(validateSession(undefined, START)).toEqual({
      valid: false,
      reason: "missing",
    });
    expect(validateSession(null, START)).toEqual({
      valid: false,
      reason: "missing",
    });
  });
});
