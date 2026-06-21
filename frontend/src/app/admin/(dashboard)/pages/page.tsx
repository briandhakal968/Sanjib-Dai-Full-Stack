/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin CMS pages list page.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useEffect, useMemo, useState, type JSX } from 'react';
import Link from 'next/link';
import { adminService } from '@/services/endpoints/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ErrorState } from '@/components/ui/error-state';
import { Badge } from '@/components/ui/badge';
import { Modal } from '@/components/ui/modal';
import { AlertTriangle } from 'lucide-react';
import type { DynamicPage } from '@/types/cms';

const PER_PAGE = 20;

const SYSTEM_PAGE_SLUGS = new Set([
  'about',
  'contact',
  'faq',
  'our-team',
  'privacy',
  'terms',
]);

export default function AdminPagesPage(): JSX.Element {
  const [pages, setPages] = useState<DynamicPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalEntries, setTotalEntries] = useState(0);
  const [confirmDeleteSlug, setConfirmDeleteSlug] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadPages(): Promise<void> {
      try {
        setLoading(true);
        const response = await adminService.getPages({
          page,
          limit: PER_PAGE,
          search: search || undefined,
        });
        if (!cancelled) {
          setPages(response.data?.data ?? []);
          const meta = response.data?.meta;
          setTotalEntries(meta?.total ?? 0);
          setTotalPages(meta?.totalPages ?? 1);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load pages.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPages();

    return () => {
      cancelled = true;
    };
  }, [search, page]);

  useEffect(() => {
    setPage(1);
  }, [search]);

  function performDelete(): void {
    if (!confirmDeleteSlug) return;
    setDeleting(true);
    void (async () => {
      try {
        await adminService.deletePage(confirmDeleteSlug);
        setPages((prev) => prev.filter((p) => p.slug !== confirmDeleteSlug));
        setTotalEntries((prev) => Math.max(0, prev - 1));
        setConfirmDeleteSlug(null);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to delete page.');
      } finally {
        setDeleting(false);
      }
    })();
  }

  const targetPage = pages.find((p) => p.slug === confirmDeleteSlug);
  const totalCount = useMemo(() => totalEntries, [totalEntries]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">CMS Pages</h1>
          <p className="mt-1 text-sm text-gray-600">
            {loading ? 'Loading…' : `${totalCount} total page${totalCount === 1 ? '' : 's'}`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild>
            <Link href="/admin/pages/new">Add Page</Link>
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <div className="w-64">
          <Input
            placeholder="Search pages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {(search) && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setSearch('')}
          >
            Clear search
          </Button>
        )}
      </div>

      {loading ? (
        <div className="flex h-96 items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-navy-900" />
            <span className="text-sm font-medium text-gray-500">Loading...</span>
          </div>
        </div>
      ) : error ? (
        <ErrorState message={error} />
      ) : pages.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center shadow-sm">
          <p className="text-sm font-medium text-gray-500">No pages found.</p>
          {search && (
            <p className="mt-1 text-xs text-gray-400">Try clearing your search.</p>
          )}
        </div>
      ) : (
        <>
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Banner</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Slug</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {pages.map((p) => {
                  const bannerUrl = p.bannerImage?.url ?? '';
                  const bannerAlt = p.bannerImage?.alt ?? p.title;
                  const isSystemPage = SYSTEM_PAGE_SLUGS.has(p.slug);
                  return (
                    <tr key={p.id}>
                      <td className="px-6 py-3">
                        {bannerUrl ? (
                          <div className="relative h-12 w-20 overflow-hidden rounded-md border border-gray-200 bg-gray-50">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={bannerUrl}
                              alt={bannerAlt}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="flex h-12 w-20 items-center justify-center rounded-md border border-dashed border-gray-300 bg-gray-50 text-xs text-gray-400">
                            No banner
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-navy-900">
                        <Link
                          href={`/admin/pages/${p.slug}/edit`}
                          className="hover:underline"
                        >
                          {p.title}
                        </Link>
                        {isSystemPage && (
                          <span className="ml-2 inline-flex items-center rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-700">
                            System
                          </span>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">/{p.slug}</td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm">
                        <Badge variant={p.status === 'published' ? 'success' : 'secondary'}>
                          {p.status}
                        </Badge>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                        <Button size="sm" variant="ghost" asChild>
                          <Link href={`/admin/pages/${p.slug}/edit`}>Edit</Link>
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-red-600 hover:text-red-700"
                          onClick={() => setConfirmDeleteSlug(p.slug)}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
              <p className="text-sm text-gray-600">
                Page {page} of {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                >
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page >= totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </>
      )}

      <Modal
        open={confirmDeleteSlug !== null}
        onOpenChange={(open) => {
          if (!open) setConfirmDeleteSlug(null);
        }}
        title="Delete page?"
        size="sm"
        showClose={false}
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100">
            <AlertTriangle className="h-5 w-5 text-red-600" aria-hidden="true" />
          </div>
          <p className="flex-1 text-sm text-gray-600">
            Are you sure you want to delete <span className="font-semibold text-gray-900">{targetPage?.title ?? 'this page'}</span>? This action cannot be undone.
          </p>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={deleting}
            onClick={() => setConfirmDeleteSlug(null)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="danger"
            size="sm"
            disabled={deleting}
            onClick={performDelete}
          >
            {deleting ? 'Deleting…' : 'Delete'}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
