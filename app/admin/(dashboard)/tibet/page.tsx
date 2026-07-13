/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin Tibet packages list page. Shows all tours whose
 *              category is "tibet" and exposes a sub-category filter for
 *              splitting Tibet Trip vs Tibet Mountain Biking.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useEffect, useState, type JSX } from 'react';
import Link from 'next/link';
import { adminService } from '@/services/endpoints/admin';
import { revalidateFrontend } from '@/services/revalidate';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ErrorState } from '@/components/ui/error-state';
import { Badge } from '@/components/ui/badge';
import { AdminPagination } from '@/components/ui/admin-pagination';
import { MountainSnow, Plus } from 'lucide-react';
import { CategoryHeroBanner } from '@/components/admin/category-hero-banner';
import { placeholderImages } from '@/config/demo-images';
import type { Trek, TourSubCategory } from '@/types/trek';

const PAGE_SIZE = 40;

const SUBCATEGORY_LABELS: Record<TourSubCategory, string> = {
  'tibet-trip': 'Tibet Trip',
  'tibet-mountain-biking': 'Tibet Mountain Biking',
};

type SubFilter = 'all' | TourSubCategory;

export default function AdminTibetPage(): JSX.Element {
  const [tours, setTours] = useState<Trek[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [subFilter, setSubFilter] = useState<SubFilter>('all');

  useEffect(() => {
    let cancelled = false;

    async function loadTours(): Promise<void> {
      try {
        setLoading(true);
        const response = await adminService.getTours({
          search,
          category: 'tibet',
          ...(subFilter !== 'all' ? { subCategory: subFilter } : {}),
          page,
          limit: PAGE_SIZE,
        });
        if (!cancelled) {
          const payload = response.data;
          setTours(payload?.data ?? []);
          setTotalPages(payload?.meta?.totalPages ?? 1);
          setTotal(payload?.meta?.total ?? 0);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load Tibet packages.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }
    loadTours();

    return () => {
      cancelled = true;
    };
  }, [search, page, subFilter]);

  useEffect(() => {
    setPage(1);
  }, [search, subFilter]);

  async function handleDelete(tour: Trek): Promise<void> {
    if (!confirm('Are you sure you want to delete this package?')) return;

    try {
      await adminService.deleteTour(tour.id);
      setTours((prev) => prev.filter((t) => t.id !== tour.id));
      setTotal((t) => Math.max(0, t - 1));
      await revalidateFrontend({
        paths: ['/', '/tibet', '/tibet/mountain-biking', `/tibet/${tour.slug}`],
        tags: ['tours', `tour:${tour.slug}`],
      });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to delete package.');
    }
  }

  return (
    <div className="space-y-6">
      <CategoryHeroBanner
        category="tibet"
        title="Tibet"
        defaultImage={placeholderImages.destination}
      />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-text">
            <MountainSnow className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-bold text-navy">Tibet Packages</h1>
        </div>
        <Button asChild>
          <Link href="/admin/tibet/new">
            <Plus className="mr-1 h-4 w-4" />
            Add Package
          </Link>
        </Button>
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <div className="max-w-sm flex-1">
          <Input
            placeholder="Search Tibet packages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-white p-1 shadow-sm">
          {(['all', 'tibet-trip', 'tibet-mountain-biking'] as SubFilter[]).map((key) => {
            const label =
              key === 'all' ? 'All' : SUBCATEGORY_LABELS[key as TourSubCategory];
            const active = subFilter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSubFilter(key)}
                className={`rounded-md px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                  active
                    ? 'bg-text text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {loading ? (
        <div className="flex h-96 items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-text" />
            <span className="text-sm font-medium text-gray-900">Loading...</span>
          </div>
        </div>
      ) : error ? (
        <ErrorState message={error} />
      ) : tours.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white py-16">
          <MountainSnow className="mb-3 h-10 w-10 text-text" />
          <p className="text-sm font-medium text-gray-900">No Tibet packages found.</p>
          <Button asChild className="mt-4">
            <Link href="/admin/tibet/new">
              <Plus className="mr-1 h-4 w-4" />
              Add Package
            </Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {tours.map((tour) => (
            <div key={tour.id} className="rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="flex items-center gap-4 px-5 py-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate text-sm font-semibold text-navy">{tour.title}</h3>
                    {tour.subCategory && (
                      <Badge variant="info" size="sm">
                        {SUBCATEGORY_LABELS[tour.subCategory]}
                      </Badge>
                    )}
                  </div>
                  <p className="font-medium mt-0.5 text-xs text-gray-900">
                    {tour.region ?? '—'} &middot; ${tour.price.amount} &middot; {tour.duration.value} {tour.duration.unit}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  {tour.isPopular && <Badge variant="warning" size="sm">Popular</Badge>}
                  <Badge variant={tour.status === 'active' ? 'success' : 'secondary'}>{tour.status}</Badge>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <Button size="sm" variant="ghost" asChild>
                    <Link href={`/admin/tours/${tour.id}`}>View</Link>
                  </Button>
                  <Button size="sm" variant="ghost" asChild>
                    <Link href={`/admin/tours/${tour.id}/edit`}>Edit</Link>
                  </Button>
                  <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700" onClick={() => handleDelete(tour)}>
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          ))}
          <AdminPagination
            page={page}
            totalPages={totalPages}
            itemCount={tours.length}
            total={total}
            itemLabel="packages"
            loading={loading}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
