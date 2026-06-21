/**
 * Popular Tours — Section showcasing 9 treks in a 3x3 grid.
 * @module Features/Home/PopularTours
 * @description Heading "Popular Trekking" with a responsive grid of 9
 * TourCard components using the trekking page's card design for
 * visual consistency. Includes skeleton loading state and
 * scroll-triggered entrance animation.
 */

'use client'

import { type JSX } from 'react'
import { motion } from 'framer-motion'
import { TourCard } from '@/components/features/trekking/tour-card/tour-card'
import { Routes } from '@/constants/routes'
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
  /** Treks to display (will be limited to 9) */
  tours: Trek[]
  /** Whether to show skeleton loading state */
  loading?: boolean
}

/**
 * "Popular Treks" section with 9 cards arranged in a 3x3 grid.
 * Uses the trekking page's TourCard for visual consistency.
 */
export function PopularTours({ tours, loading = false }: PopularToursProps): JSX.Element {
  const displayTours = tours.slice(0, 9)

  return (
    <section id="tours" className="bg-gray-50 px-4 pt-12 pb-20 sm:pt-16 sm:pb-28">
      <div className="mx-auto max-w-7xl">
        {/* Section header with horizontal dividers */}
        <motion.div
          className="mb-12 flex items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="h-px flex-1 bg-gray-300" aria-hidden="true" />
          <h2 className="text-3xl font-extrabold text-navy-900 capitalize sm:text-4xl">
            Popular Trekking
          </h2>
          <div className="h-px flex-1 bg-gray-300" aria-hidden="true" />
        </motion.div>

        {/* Tour grid - 3 columns, 3 rows (9 treks total) */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <span className="text-sm font-medium text-gray-500">Loading...</span>
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3"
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
