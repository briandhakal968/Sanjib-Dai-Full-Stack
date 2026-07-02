'use client';

import { type ReactNode } from 'react';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { trekService } from '@/services/endpoints/trekking';
import { categoryPageSettingService } from '@/services/endpoints/category-page-setting';
import { Routes } from '@/constants/routes';
import { placeholderImages } from '@/config/demo-images';
import type { TourCategory } from '@/types/category-page-setting';

interface OtherTripsMegaMenuProps {
  onNavigate?: () => void;
}

interface CategoryCard {
  category: TourCategory;
  label: string;
  href: string;
}

const categoryCards: CategoryCard[] = [
  { category: 'wellness-journey', label: 'Wellness Journey', href: Routes.WELLNESS_JOURNEY },
  { category: 'fast-packing-trips', label: 'Fast Packing Trips', href: Routes.FAST_PACKING_TRIPS },
  { category: 'heli-tours', label: 'Heli Tours', href: Routes.HELI_TOURS },
];

interface CategoryData {
  bannerImage: string | null;
  tripCount: number | null;
}

export function OtherTripsMegaMenu({ onNavigate }: OtherTripsMegaMenuProps): ReactNode {
  const [dataByCategory, setDataByCategory] = useState<Record<string, CategoryData>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load(): Promise<void> {
      try {
        // Fetch all category page settings once (single API call) and the
        // trip count per category in parallel.
        const [settingsRes, ...countResults] = await Promise.all([
          categoryPageSettingService.getSettings().catch(() => null),
          ...categoryCards.map((card) =>
            trekService
              .getAll({ category: card.category, limit: 1 })
              .then((res) => res.data?.meta?.total ?? 0)
              .catch(() => 0)
          ),
        ]);

        const bannerByCategory: Record<string, string | null> = {};
        if (settingsRes?.data) {
          for (const s of settingsRes.data) {
            bannerByCategory[s.category] = s.bannerImage;
          }
        }

        const next: Record<string, CategoryData> = {};
        categoryCards.forEach((card, i) => {
          next[card.category] = {
            bannerImage: bannerByCategory[card.category] ?? null,
            tripCount: countResults[i] as number,
          };
        });

        if (!cancelled) setDataByCategory(next);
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
          Explore Other Trips
        </h3>
        <Link
          href={Routes.HELI_TOURS}
          onClick={onNavigate}
          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#d9991a] transition-colors hover:text-[#b37a12]"
        >
          View All
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-3 gap-4">
          {categoryCards.map((card) => (
            <div
              key={card.category}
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
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {categoryCards.map((card) => {
            const data = dataByCategory[card.category];
            const imageUrl = data?.bannerImage ?? placeholderImages.tour;
            const count = data?.tripCount;
            const countLabel = count === undefined || count === null
              ? '…'
              : `${count} ${count === 1 ? 'Trip' : 'Trips'}`;
            return (
              <Link
                key={card.category}
                href={card.href}
                onClick={onNavigate}
                className="group block overflow-hidden rounded-xl border-2 border-gray-300 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                role="menuitem"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={imageUrl}
                    alt={card.label}
                    fill
                    sizes="(max-width: 768px) 80vw, 220px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-3">
                  <h4 className="text-sm font-extrabold text-navy group-hover:text-[#d9991a]">
                    {card.label}
                  </h4>
                  <div className="mt-1 flex items-center gap-2 text-[11px] font-medium text-text">
                    <span>Nepal</span>
                    <span className="h-1 w-1 rounded-full bg-text/40" />
                    <span>{countLabel}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      <div className="mt-4 border-t border-gray-100 pt-3 text-center">
        <Link
          href={Routes.HELI_TOURS}
          onClick={onNavigate}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy transition-colors hover:text-[#d9991a]"
        >
          Explore All Other Trips
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
