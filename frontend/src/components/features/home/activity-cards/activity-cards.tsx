/**
 * Activity Cards — 3-card section showing main adventure categories.
 * @module Features/Home/ActivityCards
 * @description Displays Trekking, Peak Climbing, and Mountain Biking
 * as large image cards right after the hero section.
 */

'use client'

import { type JSX } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Mountain, Pickaxe, Bike, ArrowRight } from 'lucide-react'
import { Routes } from '@/constants/routes'
import { placeholderImages } from '@/config/demo-images'

const activities = [
  {
    title: 'Trekking',
    description: 'Walk the world\'s greatest trails through the heart of the Himalayas.',
    icon: Mountain,
    image: placeholderImages.tour,
    href: Routes.TREKKING,
    count: '25+ Routes',
  },
  {
    title: 'Peak Climbing',
    description: 'Summit 6,000m peaks with expert guides and full support.',
    icon: Pickaxe,
    image: placeholderImages.destination,
    href: Routes.PEAK_CLIMBING,
    count: '8 Peaks',
  },
  {
    title: 'Mountain Biking',
    description: 'Ride epic trails from high deserts to lush valleys.',
    icon: Bike,
    image: placeholderImages.blog,
    href: Routes.MOUNTAIN_BIKING,
    count: '12 Trails',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
}

export function ActivityCards(): JSX.Element {
  return (
    <section className="relative z-10 bg-gray-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          transition={{ staggerChildren: 0.15 }}
        >
          {activities.map((activity) => {
            const Icon = activity.icon
            return (
              <motion.div
                key={activity.title}
                variants={cardVariants}
              >
                <Link
                  href={activity.href}
                  className="group block overflow-hidden rounded-2xl bg-white shadow-xl transition-shadow duration-300 hover:shadow-2xl"
                >
                  {/* Image area with icon overlay */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={activity.image}
                      alt={activity.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Subtle dark gradient at bottom so icon pops */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    {/* Icon overlaid on image, bottom-left */}
                    <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-yellow text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>

                  {/* Title & description below image */}
                  <div className="p-6">
                    <h3 className="text-xl font-extrabold text-navy">
                      {activity.title}
                    </h3>
                    <p className="font-medium mt-1 text-sm text-gray-500 truncate">
                      {activity.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs font-bold text-yellow uppercase tracking-wider">
                        {activity.count}
                      </span>
                      <span className="flex items-center gap-1 text-xs font-semibold text-text opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        Explore
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
