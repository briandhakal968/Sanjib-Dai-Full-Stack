/**
 * Client-side rate limiter for sensitive auth flows
 * @module Lib/RateLimit
 * @description In-memory rate limiter to slow down brute-force attempts
 * for login, password reset, and verification code submission.
 *
 * Note: This is a defense-in-depth layer. The authoritative rate limit
 * lives on the server (Laravel throttle middleware). This client-side
 * limiter exists to reduce server load from obvious bot traffic and to
 * give legitimate users faster feedback when they exceed attempts.
 */

interface AttemptRecord {
  /** Timestamps of recent attempts (ms epoch) */
  attempts: number[];
  /** When the window resets (ms epoch) */
  resetAt: number;
}

const RECORDS = new Map<string, AttemptRecord>();

/** Result of a rate-limit check */
export interface RateLimitResult {
  /** Whether the action is currently allowed */
  allowed: boolean;
  /** Seconds until the next attempt is allowed (0 if allowed now) */
  retryAfter: number;
  /** Human-readable message for the UI */
  message: string;
}

export interface RateLimitConfig {
  /** Maximum attempts within the window */
  maxAttempts: number;
  /** Sliding window length in seconds */
  windowSeconds: number;
  /** Cooldown after max attempts exceeded (seconds) */
  cooldownSeconds: number;
}

const DEFAULT_CONFIG: RateLimitConfig = {
  maxAttempts: 5,
  windowSeconds: 60,
  cooldownSeconds: 30,
};

/**
 * Check if an action is allowed under the rate limit.
 * Call this before making the request; if not allowed, surface the
 * returned message to the user and skip the request.
 */
export function checkRateLimit(
  key: string,
  config: Partial<RateLimitConfig> = {},
): RateLimitResult {
  const { maxAttempts, windowSeconds, cooldownSeconds } = { ...DEFAULT_CONFIG, ...config };
  const now = Date.now();
  const record = RECORDS.get(key) ?? { attempts: [], resetAt: 0 };

  // Drop attempts outside the sliding window
  record.attempts = record.attempts.filter(
    (timestamp) => now - timestamp < windowSeconds * 1000,
  );

  // If we're in cooldown, block
  if (record.resetAt > now) {
    RECORDS.set(key, record);
    const retryAfter = Math.ceil((record.resetAt - now) / 1000);
    return {
      allowed: false,
      retryAfter,
      message: `Too many attempts. Please try again in ${retryAfter} second${retryAfter === 1 ? '' : 's'}.`,
    };
  }

  if (record.attempts.length >= maxAttempts) {
    // Start cooldown
    record.resetAt = now + cooldownSeconds * 1000;
    record.attempts = [];
    RECORDS.set(key, record);
    return {
      allowed: false,
      retryAfter: cooldownSeconds,
      message: `Too many attempts. Please try again in ${cooldownSeconds} second${cooldownSeconds === 1 ? '' : 's'}.`,
    };
  }

  // Allow and record the attempt
  record.attempts.push(now);
  RECORDS.set(key, record);
  return { allowed: true, retryAfter: 0, message: '' };
}

/** Clear the rate limit history for a key (e.g. after a successful login). */
export function clearRateLimit(key: string): void {
  RECORDS.delete(key);
}

/** Get remaining attempts (for UI feedback) without recording a new one. */
export function getRateLimitStatus(
  key: string,
  config: Partial<RateLimitConfig> = {},
): { used: number; remaining: number; resetIn: number } {
  const { maxAttempts, windowSeconds } = { ...DEFAULT_CONFIG, ...config };
  const now = Date.now();
  const record = RECORDS.get(key);
  if (!record) return { used: 0, remaining: maxAttempts, resetIn: 0 };
  const active = record.attempts.filter((t) => now - t < windowSeconds * 1000);
  return {
    used: active.length,
    remaining: Math.max(0, maxAttempts - active.length),
    resetIn: record.resetAt > now ? Math.ceil((record.resetAt - now) / 1000) : 0,
  };
}
