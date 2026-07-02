'use client';

import { type ReactNode } from 'react';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { trekService } from '@/services/endpoints/trekking';
import { Routes } from '@/constants/routes';
import { placeholderImages } from '@/config/demo-images';
import type { Trek } from '@/types/trek';

interface MountainBikingMegaMenuProps {
  onNavigate?: () => void;
}

export function MountainBikingMegaMenu({ onNavigate }: MountainBikingMegaMenuProps): ReactNode {
  const [tours, setTours] = useState<Trek[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load(): Promise<void> {
      try {
        const response = await trekService.getAll({ category: 'mountain-biking', limit: 3 });
        if (cancelled) return;
        if (response.success && response.data?.tours) {
          setTours(response.data.tours.slice(0, 3));
        }
      } catch {
        // Silently fail — show empty state
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      className="absolute left-1/2 top-full z-50 mt-0 w-[760px] -translate-x-1/2 rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl"
      role="menu"
    >
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-navy">
          Featured Mountain Biking
        </h3>
        <Link
          href={Routes.MOUNTAIN_BIKING}
          onClick={onNavigate}
          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#d9991a] transition-colors hover:text-[#b37a12]"
        >
          View All
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-3 gap-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white"
            >
              <div className="aspect-[4/3] w-full animate-pulse bg-gray-100" />
              <div className="space-y-2 p-3">
                <div className="h-4 w-3/4 animate-pulse rounded bg-gray-100" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-gray-100" />
              </div>
            </div>
          ))}
        </div>
      ) : tours.length === 0 ? (
        <p className="py-6 text-center text-sm font-medium text-gray-600">
          No mountain biking packages available yet.
        </p>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {tours.map((tour) => {
            const imageUrl = tour.gallery?.[0]?.url ?? placeholderImages.tour;
            return (
              <Link
                key={tour.id}
                href={Routes.MOUNTAIN_BIKING_DETAIL(tour.slug)}
                onClick={onNavigate}
                className="group block overflow-hidden rounded-xl border-2 border-gray-300 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                role="menuitem"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={imageUrl}
                    alt={tour.title}
                    fill
                    sizes="(max-width: 768px) 80vw, 220px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-3">
                  <h4 className="text-sm font-extrabold text-navy group-hover:text-[#d9991a]">
                    {tour.title}
                  </h4>
                  <div className="mt-1 flex items-center gap-2 text-[11px] font-medium text-text">
                    <span>{tour.region ?? 'Nepal'}</span>
                    <span className="h-1 w-1 rounded-full bg-text/40" />
                    <span>{tour.duration.value} {tour.duration.unit}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      <div className="mt-4 border-t border-gray-100 pt-3 text-center">
        <Link
          href={Routes.MOUNTAIN_BIKING}
          onClick={onNavigate}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy transition-colors hover:text-[#d9991a]"
        >
          View All Mountain Biking Packages
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
