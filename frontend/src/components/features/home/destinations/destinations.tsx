/**
 * Featured Destinations — Masonry-inspired destination grid.
 * @module Features/Home/Destinations
 * @description Displays popular Nepal destinations (Everest, Annapurna, Langtang,
 * Muktinath, Pokhara, Lumbini) as cards with hover zoom effect, tour count,
 * and a link to each destination page.
 */

'use client'

import { type JSX } from 'react'
import { motion } from 'framer-motion'
import { MapPin, ArrowRight } from 'lucide-react'

interface Destination {
  /** Display name */
  name: string
  /** URL-friendly slug */
  slug: string
  /** Image source */
  image: string
  /** Alt text */
  imageAlt: string
  /** Short description */
  description: string
  /** Number of available tours */
  tourCount: number
  /** Grid span classes for masonry layout */
  span: string
}

const destinations: Destination[] = [
  {
    name: 'Everest Region',
    slug: 'everest',
    image: 'https://images.unsplash.com/photo-1552799446-159ba9523315?w=800&q=80',
    imageAlt: 'Mount Everest peak',
    description: 'Fly to the roof of the world and witness Everest in all its glory.',
    tourCount: 8,
    span: 'sm:col-span-2 sm:row-span-2',
  },
  {
    name: 'Annapurna',
    slug: 'annapurna',
    image: 'https://images.unsplash.com/photo-1592155931584-901ac15763e6?w=600&q=80',
    imageAlt: 'Annapurna mountain range',
    description: 'Soar through the Annapurna massif with iconic peak views.',
    tourCount: 6,
    span: 'sm:col-span-1 sm:row-span-1',
  },
  {
    name: 'Langtang Valley',
    slug: 'langtang',
    image: 'https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=600&q=80',
    imageAlt: 'Langtang Valley scenery',
    description: 'Alpine forests, glaciers, and traditional Tamang villages.',
    tourCount: 4,
    span: 'sm:col-span-1 sm:row-span-1',
  },
  {
    name: 'Muktinath',
    slug: 'muktinath',
    image: 'https://images.unsplash.com/photo-1593271032256-68d4d0b2f52a?w=600&q=80',
    imageAlt: 'Muktinath temple',
    description: 'Sacred temple pilgrimage with stunning Mustang landscape views.',
    tourCount: 3,
    span: 'sm:col-span-1 sm:row-span-1',
  },
  {
    name: 'Pokhara Valley',
    slug: 'pokhara',
    image: 'https://images.unsplash.com/photo-1605640840605-9a1e3b1c7b1f?w=600&q=80',
    imageAlt: 'Pokhara city and lake',
    description: 'The city of lakes with panoramic Himalayan backdrops.',
    tourCount: 10,
    span: 'sm:col-span-1 sm:row-span-1',
  },
  {
    name: 'Lumbini',
    slug: 'lumbini',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600&q=80',
    imageAlt: 'Lumbini sacred garden',
    description: 'Birthplace of Buddha, a UNESCO World Heritage site.',
    tourCount: 2,
    span: 'sm:col-span-1 sm:row-span-1',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const easeOut = [0.25, 0.46, 0.45, 0.94] as const

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: easeOut },
  },
}

/**
 * "Featured Destinations" section with a masonry-style grid layout.
 * Each destination card has a hover zoom effect, tour count badge,
 * and links through to the destination detail page.
 */
export function Destinations(): JSX.Element {
  return (
    <section className="bg-white px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-3 inline-block text-xs font-semibold tracking-widest uppercase text-yellow">
            Explore Nepal
          </span>
          <h2 className="text-3xl font-bold text-navy sm:text-4xl lg:text-5xl">
            Featured Destinations
          </h2>
          <p className="font-medium mx-auto mt-3 max-w-2xl text-gray-500">
            From the highest peaks to sacred valleys, discover Nepal&apos;s most breathtaking destinations.
          </p>
        </motion.div>

        {/* Masonry grid */}
        <motion.div
          className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:grid-rows-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {destinations.map((dest) => (
            <motion.div
              key={dest.name}
              className={`group relative cursor-pointer overflow-hidden rounded-xl ${dest.span}`}
              variants={itemVariants}
            >
              <a href={`/destinations/${dest.slug}`} className="block h-full w-full">
                <div className="relative h-full min-h-[220px] overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-text/80 via-text/30 to-transparent transition-opacity group-hover:opacity-90" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-white">
                          {dest.name}
                        </h3>
                        <p className="font-medium mt-1 text-sm text-gray-300 line-clamp-2">
                          {dest.description}
                        </p>
                      </div>
                      <ArrowRight className="h-5 w-5 shrink-0 text-yellow opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1" aria-hidden="true" />
                    </div>
                    <div className="mt-3 flex items-center gap-1 text-xs text-yellow">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      <span>{dest.tourCount} tours available</span>
                    </div>
                  </div>
                </div>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
