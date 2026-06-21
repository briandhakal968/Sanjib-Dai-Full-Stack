/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin blog posts list page.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useEffect, useMemo, useState, type JSX } from 'react';
import Link from 'next/link';
import { adminService, type AdminBlogCategory } from '@/services/endpoints/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ErrorState } from '@/components/ui/error-state';
import { Badge } from '@/components/ui/badge';
import { Modal } from '@/components/ui/modal';
import { AlertTriangle } from 'lucide-react';
import type { BlogPost } from '@/types/blog';

const PER_PAGE = 20;

interface ConfirmDialog {
  title: string;
  description: string;
  confirmLabel: string;
  confirmVariant: 'danger' | 'primary';
  onConfirm: () => void;
}

export default function AdminBlogPage(): JSX.Element {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<AdminBlogCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPosts, setTotalPosts] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);
  const [bulkDeleting, setBulkDeleting] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialog | null>(null);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadCategories(): Promise<void> {
      try {
        const response = await adminService.getBlogCategories();
        if (!cancelled) {
          setCategories(response.data ?? []);
        }
      } catch {
        // Categories are optional for the filter UI; ignore failures.
      }
    }

    loadCategories();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadPosts(): Promise<void> {
      try {
        setLoading(true);
        const response = await adminService.getBlogPosts({
          page,
          limit: PER_PAGE,
          search: search || undefined,
          category: categoryFilter || undefined,
        });
        if (!cancelled) {
          setPosts(response.data?.data ?? []);
          const meta = response.data?.meta;
          setTotalPosts(meta?.total ?? 0);
          setTotalPages(meta?.totalPages ?? 1);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : err && typeof err === 'object' && 'message' in err
                ? String((err as { message: string }).message)
                : 'Failed to load blog posts.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPosts();

    return () => {
      cancelled = true;
    };
  }, [search, categoryFilter, page]);

  // Reset to page 1 when search or category filter changes
  useEffect(() => {
    setPage(1);
  }, [search, categoryFilter]);

  // Clear selections that are no longer visible after page/filter change
  useEffect(() => {
    setSelectedSlugs((prev) => prev.filter((slug) => posts.some((p) => p.slug === slug)));
  }, [posts]);

  async function performDelete(id: string, slug: string): Promise<void> {
    try {
      await adminService.deleteBlogPost(id);
      setPosts((prev) => prev.filter((post) => post.id !== id));
      setSelectedSlugs((prev) => prev.filter((s) => s !== slug));
      setTotalPosts((prev) => Math.max(0, prev - 1));
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : err && typeof err === 'object' && 'message' in err
            ? String((err as { message: string }).message)
            : 'Failed to delete post.'
      );
    }
  }

  function handleDelete(id: string, slug: string, title: string): void {
    setConfirmDialog({
      title: 'Delete blog post?',
      description: `Are you sure you want to delete "${title}"? This action cannot be undone.`,
      confirmLabel: 'Delete',
      confirmVariant: 'danger',
      onConfirm: () => {
        setConfirmDialog(null);
        void performDelete(id, slug);
      },
    });
  }

  async function performBulkDelete(): Promise<void> {
    setBulkDeleting(true);
    try {
      await adminService.bulkDeleteBlogPosts(selectedSlugs);
      setPosts((prev) => prev.filter((post) => !selectedSlugs.includes(post.slug)));
      setTotalPosts((prev) => Math.max(0, prev - selectedSlugs.length));
      setSelectedSlugs([]);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : err && typeof err === 'object' && 'message' in err
            ? String((err as { message: string }).message)
            : 'Failed to delete selected posts.'
      );
    } finally {
      setBulkDeleting(false);
    }
  }

  function handleBulkDelete(): void {
    if (selectedSlugs.length === 0) return;
    setConfirmDialog({
      title: `Delete ${selectedSlugs.length} post(s)?`,
      description: `Are you sure you want to delete ${selectedSlugs.length} selected post(s)? This action cannot be undone.`,
      confirmLabel: 'Delete',
      confirmVariant: 'danger',
      onConfirm: () => {
        setConfirmDialog(null);
        void performBulkDelete();
      },
    });
  }

  function toggleSelection(slug: string): void {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }

  function toggleSelectAll(): void {
    const allSelected = posts.length > 0 && posts.every((p) => selectedSlugs.includes(p.slug));
    if (allSelected) {
      setSelectedSlugs([]);
    } else {
      setSelectedSlugs(posts.map((p) => p.slug));
    }
  }

  const allOnPageSelected = useMemo(
    () => posts.length > 0 && posts.every((p) => selectedSlugs.includes(p.slug)),
    [posts, selectedSlugs]
  );

  const someOnPageSelected = useMemo(
    () => posts.some((p) => selectedSlugs.includes(p.slug)) && !allOnPageSelected,
    [posts, selectedSlugs, allOnPageSelected]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Blog Posts</h1>
          <p className="mt-1 text-sm text-gray-600">
            {loading ? 'Loading…' : `${totalPosts} total blog post${totalPosts === 1 ? '' : 's'}`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {selectedSlugs.length > 0 && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="text-red-600 border-red-300 hover:bg-red-50 hover:text-red-700"
              onClick={handleBulkDelete}
              disabled={bulkDeleting}
            >
              {bulkDeleting
                ? 'Deleting…'
                : `Delete selected (${selectedSlugs.length})`}
            </Button>
          )}
          <Button asChild>
            <Link href="/admin/blog/new">Add Post</Link>
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <div className="w-64">
          <Input
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="w-56">
          <label
            htmlFor="category-filter"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-700"
          >
            Category
          </label>
          <select
            id="category-filter"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full rounded-lg border-2 border-gray-400 bg-white px-3 py-2 text-sm text-gray-950 focus:border-navy-500 focus:outline-none focus:ring-1 focus:ring-navy-500"
          >
            <option value="" className="text-gray-950">All categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.slug} className="text-gray-950">
                {cat.name}
              </option>
            ))}
          </select>
        </div>
        {(search || categoryFilter) && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setSearch('');
              setCategoryFilter('');
            }}
          >
            Clear filters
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
      ) : posts.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center shadow-sm">
          <p className="text-sm font-medium text-gray-500">No blog posts found.</p>
          {(search || categoryFilter) && (
            <p className="mt-1 text-xs text-gray-400">Try clearing your filters.</p>
          )}
        </div>
      ) : (
        <>
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="w-10 px-4 py-3 text-left">
                    <input
                      type="checkbox"
                      aria-label="Select all posts on this page"
                      checked={allOnPageSelected}
                      ref={(el) => {
                        if (el) el.indeterminate = someOnPageSelected;
                      }}
                      onChange={toggleSelectAll}
                      className="h-4 w-4 cursor-pointer rounded border-gray-300 text-navy-600 focus:ring-navy-500"
                    />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Image</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {posts.map((post) => {
                  const imageUrl = post.featuredImage?.url ?? '';
                  const imageAlt = post.featuredImage?.alt ?? post.title;
                  const isSelected = selectedSlugs.includes(post.slug);
                  return (
                    <tr
                      key={post.id}
                      className={isSelected ? 'bg-navy-50/50' : undefined}
                    >
                      <td className="w-10 px-4 py-3">
                        <input
                          type="checkbox"
                          aria-label={`Select ${post.title}`}
                          checked={isSelected}
                          onChange={() => toggleSelection(post.slug)}
                          className="h-4 w-4 cursor-pointer rounded border-gray-300 text-navy-600 focus:ring-navy-500"
                        />
                      </td>
                      <td className="px-6 py-3">
                        {imageUrl ? (
                          <div className="relative h-12 w-20 overflow-hidden rounded-md border border-gray-200 bg-gray-50">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={imageUrl}
                              alt={imageAlt}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="flex h-12 w-20 items-center justify-center rounded-md border border-dashed border-gray-300 bg-gray-50 text-xs text-gray-400">
                            No image
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-navy-900">
                        <Link
                          href={`/admin/blog/${post.slug}/edit`}
                          className="hover:underline"
                        >
                          {post.title}
                        </Link>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                        {post.category?.name ?? '—'}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm">
                        <Badge variant={post.status === 'published' ? 'success' : 'secondary'}>
                          {post.status}
                        </Badge>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                        <Button size="sm" variant="ghost" asChild>
                          <Link href={`/admin/blog/${post.slug}/edit`}>Edit</Link>
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-red-600 hover:text-red-700"
                          onClick={() => handleDelete(post.id, post.slug, post.title)}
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
        open={confirmDialog !== null}
        onOpenChange={(open) => {
          if (!open) setConfirmDialog(null);
        }}
        title={confirmDialog?.title ?? ''}
        description={confirmDialog?.description}
        size="sm"
        showClose={false}
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100">
            <AlertTriangle className="h-5 w-5 text-red-600" aria-hidden="true" />
          </div>
          <div className="flex-1 text-sm text-gray-600">
            {confirmDialog?.description}
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={bulkDeleting}
            onClick={() => setConfirmDialog(null)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant={confirmDialog?.confirmVariant === 'danger' ? 'danger' : 'primary'}
            size="sm"
            disabled={bulkDeleting}
            onClick={() => confirmDialog?.onConfirm()}
          >
            {confirmDialog?.confirmLabel ?? 'Confirm'}
          </Button>
        </div>
      </Modal>

      <Modal
        open={alertMessage !== null}
        onOpenChange={(open) => {
          if (!open) setAlertMessage(null);
        }}
        title="Notice"
        size="sm"
        showClose={false}
      >
        <p className="text-sm text-gray-600">{alertMessage}</p>
        <div className="mt-6 flex justify-end">
          <Button type="button" variant="primary" size="sm" onClick={() => setAlertMessage(null)}>
            OK
          </Button>
        </div>
      </Modal>
    </div>
  );
}
