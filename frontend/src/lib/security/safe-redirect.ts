/**
 * Safe redirect URL validation
 * @module Lib/Security/SafeRedirect
 * @description Prevents open-redirect attacks by only allowing internal
 * paths as post-login redirect targets.
 */

/**
 * Validate a redirect path is a safe internal path.
 * Returns the safe path (with leading slash) or '/' as a fallback.
 */
export function safeRedirectPath(path: unknown, fallback: string = '/'): string {
  if (typeof path !== 'string' || path.length === 0) return fallback;
  // Must start with a single forward slash
  if (!path.startsWith('/')) return fallback;
  // Must not start with // (protocol-relative URL)
  if (path.startsWith('//')) return fallback;
  // Must not contain backslashes (some browsers interpret these)
  if (path.includes('\\')) return fallback;
  // Must not contain newlines or control characters
  if (/[\r\n\t]/.test(path)) return fallback;
  // Reasonable length limit
  if (path.length > 2048) return fallback;
  return path;
}
