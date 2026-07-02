'use client'

import { type JSX } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Routes } from '@/constants/routes'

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
  { id: 'wellness', title: 'Wellness Journey', category: 'wellness-journey', unitLabel: 'Retreats', image: '/activity-icons/wellness.jpeg', href: Routes.WELLNESS_JOURNEY },
  { id: 'trekking', title: 'Trekking', category: 'trekking', unitLabel: 'Routes', image: '/activity-icons/trekking.jpeg', href: Routes.TREKKING },
  { id: 'fast-packing', title: 'Fast Packing Trips', category: 'fast-packing-trips', unitLabel: 'Expeditions', image: '/activity-icons/fast-packing.jpeg', href: Routes.FAST_PACKING_TRIPS },
  { id: 'mountain-biking', title: 'Mountain Biking', category: 'mountain-biking', unitLabel: 'Trails', image: '/activity-icons/mountain-biking.jpeg', href: Routes.MOUNTAIN_BIKING },
  { id: 'peak-climbing', title: 'Peak Climbing', category: 'peak-climbing', unitLabel: 'Peaks', image: '/activity-icons/peak-climbing.jpeg', href: Routes.PEAK_CLIMBING },
  { id: 'heli-tours', title: 'Heli Tours', category: 'heli-tours', unitLabel: 'Tours', image: '/activity-icons/heli-tours.jpeg', href: Routes.HELI_TOURS },
]

export interface ActivityPathProps {
  /** Pre-fetched counts per activity id, fetched server-side. */
  counts?: Record<string, number>;
}

export function ActivityPath({ counts = {} }: ActivityPathProps = {}): JSX.Element {
  return (
    <section id="activity-path" className="bg-white px-4 py-6 sm:py-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6 lg:grid-cols-6">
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
                  className="group flex flex-col items-center rounded-xl bg-white px-2 py-6 text-center transition-all duration-300 hover:-translate-y-2 sm:py-10"
                >
                  <div className="flex h-32 w-32 items-center justify-center rounded-full border-2 border-yellow p-2 transition-all duration-300 group-hover:scale-110 sm:h-32 sm:w-32 md:h-36 md:w-36">
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-[#f5f5f5] p-[22px]">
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
