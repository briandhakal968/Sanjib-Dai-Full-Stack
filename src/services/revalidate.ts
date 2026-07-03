/**
 * On-demand revalidation client helper.
 *
 * Calls the /api/revalidate endpoint to invalidate Next.js data cache
 * immediately after admin create/update/delete operations, so the
 * frontend reflects changes without waiting for the revalidate window.
 *
 * No-op if REVALIDATE_SECRET is not configured.
 */
const REVALIDATE_SECRET = process.env.NEXT_PUBLIC_REVALIDATE_SECRET;

export interface RevalidatePayload {
  /** Page paths to revalidate, e.g. ['/peak-climbing', '/peak-climbing/island-peak-climbing'] */
  paths?: string[];
  /** Cache tags to revalidate, e.g. ['tours', 'tour:island-peak-climbing'] */
  tags?: string[];
}

export async function revalidateFrontend(payload: RevalidatePayload): Promise<void> {
  if (!REVALIDATE_SECRET) {
    // Not configured in this environment — silently skip. Admin still gets
    // updates within the revalidate window (60s).
    return;
  }
  try {
    await fetch('/api/revalidate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-revalidate-secret': REVALIDATE_SECRET,
      },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    // Don't block the admin action if revalidation fails; the page will
    // refresh on its own within 60s.
    console.warn('[revalidateFrontend] failed:', err);
  }
}
