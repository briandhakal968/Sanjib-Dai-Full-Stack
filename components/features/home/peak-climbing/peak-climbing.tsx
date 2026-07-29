'use client'

import { motion } from 'framer-motion'
import { TourCard } from '@/components/features/trekking/tour-card/tour-card'
import { HomeTourCardPrice } from '@/components/features/home/popular-tours/home-tour-card-price'
import { Routes } from '@/constants/routes'
import { usePreloadedTours } from '@/components/layout/header/mega-menu-preloader'
import type { JSX } from 'react'
import type { Trek } from '@/types/trek'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
} as const

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
} as const

export interface PeakClimbingProps {
  limit?: number
  tours?: Trek[]
}

export function PeakClimbing({ limit = 3, tours: initialTours }: PeakClimbingProps): JSX.Element | null {
  const { tours: preloaded } = usePreloadedTours('peak-climbing');
  const source: Trek[] = initialTours && initialTours.length > 0 ? initialTours : preloaded;
  const treks: Trek[] = source.slice(0, limit);

  if (treks.length === 0) {
    return null;
  }

  return (
    <section className="bg-white px-4 pt-10 pb-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-6 flex flex-col items-center justify-center gap-3 text-center sm:mb-12 sm:flex-row sm:gap-4 sm:text-left"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="hidden h-0.5 flex-1 bg-gradient-to-r from-transparent via-yellow to-yellow sm:block" aria-hidden="true" />
          <h2 className="text-center text-2xl font-extrabold text-navy capitalize sm:text-3xl lg:text-4xl">
            Stands Above The Clouds
          </h2>
          <div className="hidden h-0.5 flex-1 bg-gradient-to-l from-transparent via-yellow to-yellow sm:block" aria-hidden="true" />
        </motion.div>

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
                detailHref={Routes.PEAK_CLIMBING_DETAIL(trek.slug)}
                imageOverlay={<HomeTourCardPrice tour={trek} />}
                className="h-full"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
