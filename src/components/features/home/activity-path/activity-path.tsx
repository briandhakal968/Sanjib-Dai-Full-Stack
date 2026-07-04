'use client'

import { useEffect, useState } from 'react'
import { type JSX } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Routes } from '@/constants/routes'
import { trekService } from '@/services/endpoints/trekking'
import { usePreloadedTours } from '@/components/layout/header/mega-menu-preloader'

const easeOut = [0.25, 0.46, 0.45, 0.94] as const

interface Activity {
  id: string
  title: string
  category: 'wellness-journey' | 'trekking' | 'fast-packing-trips' | 'mountain-biking' | 'peak-climbing' | 'heli-tours'
  unitLabel: string
  image: string
  href: string
}

const activities: Activity[] = [
  // { id: 'wellness', title: 'Wellness Journey', category: 'wellness-journey', unitLabel: 'Retreats', image: '/activity-icons/wellness.jpeg', href: Routes.WELLNESS_JOURNEY },
  { id: 'trekking', title: 'Trekking', category: 'trekking', unitLabel: 'Routes', image: '/activity-icons/trekking.jpeg', href: Routes.TREKKING },
  // { id: 'fast-packing', title: 'Fast Packing Trips', category: 'fast-packing-trips', unitLabel: 'Expeditions', image: '/activity-icons/fast-packing.jpeg', href: Routes.FAST_PACKING_TRIPS },
  { id: 'mountain-biking', title: 'Mountain Biking', category: 'mountain-biking', unitLabel: 'Trails', image: '/activity-icons/mountain-biking.jpeg', href: Routes.MOUNTAIN_BIKING },
  { id: 'peak-climbing', title: 'Peak Climbing', category: 'peak-climbing', unitLabel: 'Peaks', image: '/activity-icons/peak-climbing.jpeg', href: Routes.PEAK_CLIMBING },
  { id: 'heli-tours', title: 'Heli Experience', category: 'heli-tours', unitLabel: 'Tours', image: '/activity-icons/heli-tours.jpeg', href: Routes.HELI_TOURS },
]

export interface ActivityPathProps {
  /** Pre-fetched counts per activity id, fetched server-side. */
  counts?: Record<string, number>;
}

export function ActivityPath({ counts: initialCounts }: ActivityPathProps = {}): JSX.Element {
  // Read counts from the shared preloader cache. Each category has its
  // own preloaded tours list; we use the length as a quick count.
  const trekking = usePreloadedTours('trekking');
  const peakClimbing = usePreloadedTours('peak-climbing');
  const mountainBiking = usePreloadedTours('mountain-biking');
  // const wellness = usePreloadedTours('wellness-journey');
  // const fastPacking = usePreloadedTours('fast-packing-trips');
  const heliTours = usePreloadedTours('heli-tours');

  const preloadedCounts: Record<string, number> = {
    // wellness: wellness.tours.length,
    trekking: trekking.tours.length,
    // 'fast-packing': fastPacking.tours.length,
    'mountain-biking': mountainBiking.tours.length,
    'peak-climbing': peakClimbing.tours.length,
    'heli-tours': heliTours.tours.length,
  };

  const [counts, setCounts] = useState<Record<string, number>>(() => {
    if (initialCounts && Object.keys(initialCounts).length > 0) return initialCounts;
    const hasAny = Object.values(preloadedCounts).some((v) => v > 0);
    return hasAny ? preloadedCounts : {};
  });

  useEffect(() => {
    if (initialCounts && Object.keys(initialCounts).length > 0) return;
    // If we already have counts from the preload, skip the extra fetches.
    const hasAny = Object.values(preloadedCounts).some((v) => v > 0);
    if (hasAny) {
      setCounts(preloadedCounts);
      return;
    }
    let cancelled = false;
    (async () => {
      const results = await Promise.all(
        activities.map(async (a) => {
          try {
            const res = await trekService.getAll({ category: a.category, limit: 1 });
            return [a.id, res.data?.meta?.total ?? 0] as const;
          } catch {
            return [a.id, 0] as const;
          }
        }),
      );
      if (!cancelled) setCounts(Object.fromEntries(results));
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section id="activity-path" className="bg-white px-4 py-6 sm:py-8">
      <div className="mx-auto w-full max-w-[960px]">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-3 lg:grid-cols-4">
          {activities.map((activity, i) => {
            const count = counts[activity.id];
            const displayCount = count === undefined ? '…' : `${count} ${activity.unitLabel}`;
            return (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: easeOut }}
              >
                <Link
                  href={activity.href}
                  className="group flex flex-col items-center rounded-xl bg-white px-2 py-6 text-center transition-all duration-300 sm:py-10"
                >
                  <div className="flex h-40 w-40 items-center justify-center rounded-full border-2 border-yellow p-2 transition-all duration-300 group-hover:scale-110 sm:h-40 sm:w-40 md:h-44 md:w-44">
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-[#f5f5f5] p-[32px]">
                      <div className="relative h-full w-full">
                        <Image
                          src={activity.image}
                          alt={activity.title}
                          fill
                          sizes="(max-width: 640px) 88px, (max-width: 768px) 96px, 108px"
                          className="object-contain"
                        />
                      </div>
                    </div>
                  </div>
                  <span className="mt-[10px] text-sm font-semibold text-navy sm:text-base">
                    {activity.title}
                  </span>
                  <span className="mt-0.5 text-[11px] font-medium text-gray-500 sm:text-xs">
                    {displayCount}
                  </span>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
