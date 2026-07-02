/**
 * On-demand revalidation endpoint.
 *
 * Called by the admin UI after creating/updating/deleting content so the
 * affected frontend pages reflect the change immediately (instead of
 * waiting for the revalidate window to expire).
 *
 * Auth: requires a shared secret in the `x-revalidate-secret` header.
 * The secret must match the `REVALIDATE_SECRET` env var.
 *
 * Request body:
 *   {
 *     "paths": ["/peak-climbing", "/peak-climbing/island-peak-climbing"],
 *     "tags": ["tours", "tour:island-peak-climbing"]
 *   }
 */
import { revalidatePath, revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest): Promise<NextResponse> {
  const secret = process.env.REVALIDATE_SECRET;
  const provided = req.headers.get('x-revalidate-secret');

  if (!secret) {
    return NextResponse.json(
      { revalidated: false, error: 'REVALIDATE_SECRET is not configured on the server' },
      { status: 500 },
    );
  }
  if (!provided || provided !== secret) {
    return NextResponse.json({ revalidated: false, error: 'Invalid secret' }, { status: 401 });
  }

  let body: { paths?: string[]; tags?: string[] } = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ revalidated: false, error: 'Invalid JSON body' }, { status: 400 });
  }

  const revalidatedPaths: string[] = [];
  const revalidatedTags: string[] = [];

  for (const p of body.paths ?? []) {
    revalidatePath(p);
    revalidatedPaths.push(p);
  }
  for (const t of body.tags ?? []) {
    revalidateTag(t, 'max');
    revalidatedTags.push(t);
  }

  return NextResponse.json({
    revalidated: true,
    paths: revalidatedPaths,
    tags: revalidatedTags,
    now: Date.now(),
  });
}
