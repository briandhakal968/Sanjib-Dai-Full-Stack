/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin edit Trekking page.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useEffect, useState, type JSX } from 'react';
import { useParams } from 'next/navigation';
import { adminService } from '@/services/endpoints/admin';
import { TourForm } from '@/components/admin/tour-form';
import { ErrorState } from '@/components/ui/error-state';
import type { Trek } from '@/types/trek';

export default function AdminEditTourPage(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const [tour, setTour] = useState<Trek | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadTour(): Promise<void> {
      try {
        const response = await adminService.getTour(id);
        if (!cancelled) {
          setTour(response.data);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load tour.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadTour();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl space-y-6">
        <h1 className="text-2xl font-bold text-navy-900">Edit Tour</h1>
        <div className="flex h-96 items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-navy-900" />
            <span className="text-sm font-medium text-gray-500">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error || !tour) {
    return <ErrorState message={error ?? 'Tour not found.'} />;
  }

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold text-navy-900">Edit Tour</h1>
      <TourForm tour={tour} />
    </div>
  );
}
