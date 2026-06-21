/**
 * ActivityPath — Curved path section with 3 circle cards for activities.
 * @module Features/Home/ActivityPath
 * @description Visual section showing a curved path (SVG) with 3 grooves.
 * Each groove contains a circular card with the activity name, image,
 * and details for Trekking, Peak Climbing, and Mountain Biking.
 */

'use client'

import { type JSX } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Mountain, MountainSnow, Bike, ArrowRight } from 'lucide-react'
import { Routes } from '@/constants/routes'
import { placeholderImages } from '@/config/demo-images'

const easeOut = [0.25, 0.46, 0.45, 0.94] as const

interface Activity {
  id: string
  title: string
  href: string
  image: string
  icon: typeof Mountain
  accent: string
  count: number
  countLabel: string
}

const activities: Activity[] = [
  {
    id: 'trekking',
    title: 'Trekking',
    href: Routes.TREKKING,
    image: placeholderImages.tour,
    icon: Mountain,
    accent: 'from-emerald-400 to-emerald-600',
    count: 25,
    countLabel: 'Trips',
  },
  {
    id: 'peak-climbing',
    title: 'Peak Climbing',
    href: Routes.PEAK_CLIMBING,
    image: placeholderImages.destination,
    icon: MountainSnow,
    accent: 'from-sky-400 to-blue-600',
    count: 3,
    countLabel: 'Trips',
  },
  {
    id: 'mountain-biking',
    title: 'Mountain Biking',
    href: Routes.MOUNTAIN_BIKING,
    image: placeholderImages.tour,
    icon: Bike,
    accent: 'from-amber-400 to-orange-600',
    count: 3,
    countLabel: 'Trips',
  },
]

/**
 * Renders a curved path with 3 circle cards positioned at the grooves.
 * The path is an SVG that curves from left to right with two bumps.
 * Each circle card sits inside a "groove" on the path.
 */
export function ActivityPath(): JSX.Element {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-navy-50/40 to-white px-4 py-16 sm:py-20">
      {/* SVG curved line that spans the full width edge-to-edge */}
      <svg
        className="absolute inset-0 hidden h-full w-full sm:block"
        viewBox="0 0 1400 360"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Soft background path - extends beyond the content width */}
        <path
          d="M 0 180 C 100 180, 200 60, 300 60 C 400 60, 450 180, 550 180 C 650 180, 700 300, 800 300 C 900 300, 950 180, 1050 180 C 1150 180, 1200 60, 1300 60 C 1350 60, 1380 180, 1400 180"
          stroke="url(#pathGradient)"
          strokeWidth="70"
          strokeLinecap="round"
          fill="none"
          opacity="0.12"
        />
        {/* Main dashed path - extends beyond the content width */}
        <path
          d="M 0 180 C 100 180, 200 60, 300 60 C 400 60, 450 180, 550 180 C 650 180, 700 300, 800 300 C 900 300, 950 180, 1050 180 C 1150 180, 1200 60, 1300 60 C 1350 60, 1380 180, 1400 180"
          stroke="url(#pathGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="8 8"
          fill="none"
        />
        <defs>
          <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FD4620" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#FD4620" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FD4620" stopOpacity="0.4" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative mx-auto max-w-7xl">
        {/* Circle cards limited to content width */}
        <div className="relative grid grid-cols-1 items-center gap-12 sm:grid-cols-3 sm:gap-0">
          {activities.map((activity, i) => {
            const Icon = activity.icon
            return (
              <motion.div
                key={activity.id}
                className="flex flex-col items-center"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.15, ease: easeOut }}
              >
                {/* Outer pulsing rings */}
                <div className="relative">
                  <div className="absolute inset-0 -m-3 rounded-full border-2 border-gold-500/30" aria-hidden="true" />
                  <div className="absolute inset-0 -m-6 rounded-full border border-gold-500/15" aria-hidden="true" />

                  {/* Circle card */}
                  <Link
                    href={activity.href}
                    className="group relative block h-48 w-48 overflow-hidden rounded-full border-4 border-white shadow-2xl transition-transform duration-500 hover:scale-110 sm:h-56 sm:w-56 md:h-64 md:w-64 lg:h-72 lg:w-72"
                    aria-label={`Explore ${activity.title}`}
                  >
                    {/* Image */}
                    <Image
                      src={activity.image}
                      alt={activity.title}
                      fill
                      sizes="(max-width: 640px) 192px, (max-width: 1024px) 224px, 288px"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Dark gradient overlay for legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/60 to-navy-900/40" />

                    {/* Centered content: icon + title + count */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                      {/* Icon badge */}
                      <div className={`mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${activity.accent} text-white shadow-lg transition-transform duration-500 group-hover:scale-110`}>
                        <Icon className="h-7 w-7" aria-hidden="true" />
                      </div>

                      {/* Title */}
                      <h3 className="text-base font-extrabold text-white uppercase tracking-wider sm:text-lg md:text-xl">
                        {activity.title}
                      </h3>

                      {/* Trip count */}
                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="text-2xl font-extrabold text-gold-400 sm:text-3xl">
                          {activity.count}
                        </span>
                        <span className="text-[10px] font-semibold tracking-widest text-white/80 uppercase sm:text-xs">
                          {activity.countLabel}
                        </span>
                      </div>

                      {/* Hover Explore link */}
                      <span className="mt-3 inline-flex items-center justify-center gap-1 text-[10px] font-semibold text-gold-300 uppercase tracking-wider opacity-0 transition-all group-hover:opacity-100">
                        Explore
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
