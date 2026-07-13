'use client';

import { type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Bike, Compass } from 'lucide-react';
import { Routes } from '@/constants/routes';
import { placeholderImages } from '@/config/demo-images';
import { usePreloadedTours } from './mega-menu-preloader';
import type { Trek } from '@/types/trek';

interface TibetMegaMenuProps {
  onNavigate?: () => void;
}

interface SubCategoryColumnProps {
  title: string;
  viewAllHref: string;
  tours: Trek[];
  loading: boolean;
  onNavigate?: () => void;
  accentIcon: ReactNode;
}

function SubCategoryColumn({
  title,
  viewAllHref,
  tours,
  loading,
  onNavigate,
  accentIcon,
}: SubCategoryColumnProps): ReactNode {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h4 className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-navy">
          <span className="text-[#d9991a]">{accentIcon}</span>
          {title}
        </h4>
        <Link
          href={viewAllHref}
          onClick={onNavigate}
          className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#d9991a] transition-colors hover:text-[#b37a12]"
        >
          View All
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-3">
          {[0, 1].map((i) => (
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
        <p className="rounded-lg border border-dashed border-gray-300 bg-gray-50 py-6 text-center text-xs font-medium text-gray-600">
          No packages yet.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {tours.slice(0, 2).map((tour) => {
            const imageUrl = tour.gallery?.[0]?.url ?? placeholderImages.tour;
            return (
              <Link
                key={tour.id}
                href={Routes.TIBET_DETAIL(tour.slug)}
                onClick={onNavigate}
                className="group block overflow-hidden rounded-xl border-2 border-gray-300 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                role="menuitem"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={imageUrl}
                    alt={tour.title}
                    fill
                    sizes="(max-width: 768px) 80vw, 160px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-2.5">
                  <h5 className="text-xs font-extrabold text-navy group-hover:text-[#d9991a]">
                    {tour.title}
                  </h5>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[10px] font-medium text-text">
                    <span>{tour.region ?? 'Tibet'}</span>
                    <span className="h-1 w-1 rounded-full bg-text/40" />
                    <span>{tour.duration.value} {tour.duration.unit}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function TibetMegaMenu({ onNavigate }: TibetMegaMenuProps): ReactNode {
  const { tours: tripTours, loading: tripLoading } = usePreloadedTours('tibet-trip');
  const { tours: bikeTours, loading: bikeLoading } = usePreloadedTours('tibet-mountain-biking');

  return (
    <div
      className="absolute left-1/2 top-full z-50 mt-0 w-[760px] -translate-x-1/2 rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl"
      role="menu"
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-navy">
          Explore Tibet
        </h3>
        <Link
          href={Routes.TIBET}
          onClick={onNavigate}
          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#d9991a] transition-colors hover:text-[#b37a12]"
        >
          Tibet Trip
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <SubCategoryColumn
          title="Tibet Trip"
          viewAllHref={Routes.TIBET}
          tours={tripTours}
          loading={tripLoading}
          onNavigate={onNavigate}
          accentIcon={<Compass className="h-3.5 w-3.5" aria-hidden="true" />}
        />
        <SubCategoryColumn
          title="Tibet Mountain Biking"
          viewAllHref={Routes.TIBET_MOUNTAIN_BIKING}
          tours={bikeTours}
          loading={bikeLoading}
          onNavigate={onNavigate}
          accentIcon={<Bike className="h-3.5 w-3.5" aria-hidden="true" />}
        />
      </div>

      <div className="mt-5 border-t border-gray-100 pt-3 text-center">
        <Link
          href={Routes.TIBET}
          onClick={onNavigate}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy transition-colors hover:text-[#d9991a]"
        >
          View All Tibet Packages
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
