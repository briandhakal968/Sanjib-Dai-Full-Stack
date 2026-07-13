'use client'

import { type JSX } from 'react'
import { motion } from 'framer-motion'
import { TourCard } from '@/components/features/trekking/tour-card/tour-card'
import { Routes } from '@/constants/routes'
import { usePreloadedAllTours } from '@/components/layout/header/mega-menu-preloader'
import type { Trek } from '@/types/trek'
import { HomeTourCardPrice } from './home-tour-card-price'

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

export interface PopularToursProps {
  tours?: Trek[]
  loading?: boolean
}

export function PopularTours({ tours: initialTours }: PopularToursProps): JSX.Element {
  // Read from the shared preloader cache so the data is already
  // available when this section mounts — no "Loading..." flash.
  const { tours: preloaded } = usePreloadedAllTours();
  const displayTours: Trek[] = (initialTours && initialTours.length > 0 ? initialTours : preloaded).slice(0, 9);
  const showLoading = displayTours.length === 0;

  return (
    <section id="tours" className="bg-gray-50 px-4 pt-0 pb-20 sm:pb-24">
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
            Walk The Legendary Trails Of Nepal
          </h2>
          <div className="hidden h-0.5 flex-1 bg-gradient-to-l from-transparent via-yellow to-yellow sm:block" aria-hidden="true" />
        </motion.div>

        {showLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="overflow-hidden rounded-xl border border-gray-100 bg-white">
                <div className="aspect-[4/3] w-full animate-pulse bg-gray-100" />
                <div className="space-y-2 p-4">
                  <div className="h-4 w-3/4 animate-pulse rounded bg-gray-100" />
                  <div className="h-3 w-1/2 animate-pulse rounded bg-gray-100" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 gap-6 sm:gap-10 sm:grid-cols-2 lg:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            {displayTours.map((tour) => (
              <motion.div key={tour.id} variants={itemVariants} className="h-full">
                <TourCard
                  tour={tour}
                  detailHref={Routes.TREKKING_DETAIL(tour.slug)}
                  imageOverlay={<HomeTourCardPrice tour={tour} />}
                  className="h-full"
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
