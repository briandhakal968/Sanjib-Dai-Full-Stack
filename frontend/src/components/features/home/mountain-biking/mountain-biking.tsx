'use client'

import { useState, useEffect, type JSX } from 'react'
import { motion } from 'framer-motion'
import { TourCard } from '@/components/features/trekking/tour-card/tour-card'
import { Routes } from '@/constants/routes'
import type { Trek } from '@/types/trek'
import { HomeTourCardPrice } from '@/components/features/home/popular-tours/home-tour-card-price'

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'https://demo.dilscashmere.com';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const easeOut = [0.25, 0.46, 0.45, 0.94] as const

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOut },
  },
}

export interface MountainBikingProps {
  limit?: number
  tours?: Trek[]
}

export function MountainBiking({ limit = 3, tours: initialTours }: MountainBikingProps): JSX.Element | null {
  const [tours, setTours] = useState<Trek[]>(initialTours ?? []);
  const [loading, setLoading] = useState(!initialTours);

  useEffect(() => {
    if (initialTours && initialTours.length > 0) return;
    setLoading(true);
    fetch(`${API_BASE}/api/tours?category=mountain-biking&limit=${limit}`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data?.tours) {
          setTours(data.data.tours.slice(0, limit));
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [limit, initialTours]);

  if (loading) return null;

  const treks: Trek[] = tours.slice(0, limit);

  if (treks.length === 0) {
    return null;
  }

  return (
    <section className="bg-white px-4 pt-0 pb-20 sm:pb-24">
      <div className="mx-auto max-w-7xl">
        {/* Section header with horizontal dividers */}
        <motion.div
          className="mb-12 flex items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="h-0.5 flex-1 bg-gradient-to-r from-transparent via-yellow to-yellow" aria-hidden="true" />
          <h2 className="text-2xl font-extrabold text-navy capitalize sm:text-3xl lg:text-4xl">
            Ride the worlds Greatest Mountain Trails
          </h2>
          <div className="h-0.5 flex-1 bg-gradient-to-l from-transparent via-yellow to-yellow" aria-hidden="true" />
        </motion.div>

        {/* Mountain biking grid - 3 columns */}
        <motion.div
          className="grid grid-cols-1 gap-6 sm:gap-10 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {treks.map((trek) => (
            <motion.div key={trek.id} variants={itemVariants} className="h-full">
              <TourCard
                tour={trek}
                detailHref={Routes.MOUNTAIN_BIKING_DETAIL(trek.slug)}
                imageOverlay={<HomeTourCardPrice tour={trek} />}
                className="h-full"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
