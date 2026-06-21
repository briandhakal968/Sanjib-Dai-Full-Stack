/**
 * Peak Climbing — Section showcasing peak climbing packages in a 3x3 grid.
 * @module Features/Home/PeakClimbing
 * @description Heading "Peak Climbing" with a responsive grid of TourCard
 * components using the peak climbing page's package data for visual
 * consistency. Includes scroll-triggered entrance animation.
 */

'use client'

import { type JSX } from 'react'
import { motion } from 'framer-motion'
import { TourCard } from '@/components/features/trekking/tour-card/tour-card'
import { Routes } from '@/constants/routes'
import type { Trek } from '@/types/trek'
import { peakClimbingPackages, peakClimbingToTrek } from '@/data/peak-climbing-data'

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

export interface PeakClimbingProps {
  /** Maximum number of peak climbing packages to display (default 3) */
  limit?: number
}

/**
 * "Peak Climbing" section with packages arranged in a 3-column grid.
 * Uses the same TourCard as PopularTours for visual consistency.
 */
export function PeakClimbing({ limit = 3 }: PeakClimbingProps): JSX.Element {
  const treks: Trek[] = peakClimbingPackages.slice(0, limit).map(peakClimbingToTrek)

  return (
    <section className="bg-white px-4 pt-12 pb-20 sm:pt-16 sm:pb-28">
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
            Peak Climbing
          </h2>
          <div className="h-px flex-1 bg-gray-300" aria-hidden="true" />
        </motion.div>

        {/* Peak climbing grid - 3 columns */}
        <motion.div
          className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3"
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
                className="h-full"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
