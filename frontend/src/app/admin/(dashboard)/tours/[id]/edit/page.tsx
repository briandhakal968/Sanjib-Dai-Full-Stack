'use client';

import { useEffect, useState, type JSX } from 'react';
import { useParams } from 'next/navigation';
import { adminService } from '@/services/endpoints/admin';
import { ErrorState } from '@/components/ui/error-state';
import { TourForm } from '@/components/admin/tour-form';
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
          let message = 'Failed to load tour.';
          if (err instanceof Error) {
            message = err.message;
          } else if (typeof err === 'object' && err !== null && 'message' in err) {
            message = String((err as { message: unknown }).message);
          }
          setError(message);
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
      <div className="space-y-6">
        <div className="flex h-96 items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-text" />
            <span className="text-sm font-medium text-gray-900">Loading tour...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error || !tour) {
    return <ErrorState message={error ?? 'Tour not found.'} />;
  }

  return (
    <div className="space-y-4">
      <TourForm key={tour.id} tour={tour} />
    </div>
  );
}
