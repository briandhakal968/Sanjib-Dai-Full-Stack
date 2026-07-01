'use client'

import { useState, useEffect, type JSX } from 'react'
import { motion } from 'framer-motion'
import { TourCard } from '@/components/features/trekking/tour-card/tour-card'
import { Routes } from '@/constants/routes'
import type { Trek } from '@/types/trek'
import { HomeTourCardPrice } from './home-tour-card-price'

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

export interface PopularToursProps {
  tours?: Trek[]
  loading?: boolean
}

export function PopularTours({ tours: initialTours, loading = false }: PopularToursProps): JSX.Element {
  const [tours, setTours] = useState<Trek[]>(initialTours ?? []);
  const [isLoading, setIsLoading] = useState(loading || !initialTours);

  useEffect(() => {
    if (initialTours && initialTours.length > 0) return;
    setIsLoading(true);
    fetch(`${API_BASE}/api/tours?limit=9`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data?.tours) {
          setTours(data.data.tours.slice(0, 9));
        }
      })
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, [initialTours]);

  const displayTours = tours.slice(0, 9)

  return (
    <section id="tours" className="bg-gray-50 px-4 pt-0 pb-20 sm:pb-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-12 flex items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="h-0.5 flex-1 bg-gradient-to-r from-transparent via-yellow to-yellow" aria-hidden="true" />
          <h2 className="text-2xl font-extrabold text-navy capitalize sm:text-3xl lg:text-4xl">
            Walk The Legendary Trails Of Nepal
          </h2>
          <div className="h-0.5 flex-1 bg-gradient-to-l from-transparent via-yellow to-yellow" aria-hidden="true" />
        </motion.div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <span className="text-sm font-medium text-gray-500">Loading...</span>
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
