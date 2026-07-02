'use client';

import { useEffect, useState, type JSX } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { adminService } from '@/services/endpoints/admin';
import { ErrorState } from '@/components/ui/error-state';
import { AdminTourDetail } from '@/components/admin/admin-tour-detail';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Edit3 } from 'lucide-react';
import type { Trek } from '@/types/trek';

export default function AdminTourDetailPage(): JSX.Element {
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

const category = tour.category ?? 'trekking';
  const backHref = category === 'peak-climbing'
    ? '/admin/peak-climbing'
    : category === 'mountain-biking'
      ? '/admin/mountain-biking'
      : '/admin/trekking';

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link href={backHref}>
              <ArrowLeft className="h-4 w-4" />
              Back
            </Link>
          </Button>
          <h1 className="text-2xl font-bold text-navy">{tour.title}</h1>
        </div>
        <Button variant="outline" size="sm" asChild>
          <Link href={`/admin/tours/${tour.id}/edit`}>
            <Edit3 className="h-4 w-4" />
            Edit with Form
          </Link>
        </Button>
      </div>

      <AdminTourDetail tour={tour} />
    </div>
  );
}
