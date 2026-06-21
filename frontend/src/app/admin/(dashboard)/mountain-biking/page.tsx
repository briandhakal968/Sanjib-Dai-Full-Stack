/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin Mountain Biking packages list page.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useEffect, useState, type JSX } from 'react';
import Link from 'next/link';
import { adminService } from '@/services/endpoints/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ErrorState } from '@/components/ui/error-state';
import { Badge } from '@/components/ui/badge';
import { Bike, Plus } from 'lucide-react';
import type { Trek } from '@/types/trek';

export default function AdminMountainBikingPage(): JSX.Element {
  const [tours, setTours] = useState<Trek[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadTours(): Promise<void> {
      try {
        setLoading(true);
        const response = await adminService.getTours({ search });
        if (!cancelled) {
          setTours(response.data?.data ?? []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load mountain biking packages.');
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
  }, [search]);

  async function handleDelete(id: string): Promise<void> {
    if (!confirm('Are you sure you want to delete this package?')) return;

    try {
      await adminService.deleteTour(id);
      setTours((prev) => prev.filter((tour) => tour.id !== id));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to delete package.');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
            <Bike className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-bold text-navy-900">Mountain Biking Packages</h1>
        </div>
        <Button asChild>
          <Link href="/admin/tours/new">
            <Plus className="mr-1 h-4 w-4" />
            Add Package
          </Link>
        </Button>
      </div>

      <div className="max-w-sm">
        <Input
          placeholder="Search mountain biking packages..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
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
      ) : (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Region</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Popular</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {tours.map((tour) => (
                <tr key={tour.id}>
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-navy-900">{tour.title}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">{tour.region ?? '—'}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">${tour.price.amount}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">
                    {tour.isPopular ? (
                      <Badge variant="warning" size="sm">Popular</Badge>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">
                    <Badge variant={tour.status === 'active' ? 'success' : 'secondary'}>{tour.status}</Badge>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                    <Button size="sm" variant="ghost" asChild>
                      <Link href={`/admin/tours/${tour.id}/edit`}>Edit</Link>
                    </Button>
                    <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700" onClick={() => handleDelete(tour.id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
