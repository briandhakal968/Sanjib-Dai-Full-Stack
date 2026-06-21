/**
 * Fleet Showcase — Helicopter fleet section with interactive tabs.
 * @module Features/Home/Fleet
 * @description Displays helicopter models as cards with image, name,
 * capacity, speed, and features. Tab-based filtering by helicopter type.
 * Links to a full fleet page.
 */

'use client'

import { useState, type JSX } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Users, Gauge, Wifi, Snowflake, ArmchairIcon, Luggage, ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button/button'

interface FleetHelicopter {
  /** Model name */
  model: string
  /** Helicopter type/category */
  type: string
  /** Image URL */
  image: string
  /** Alt text */
  imageAlt: string
  /** Passenger capacity */
  capacity: number
  /** Cruise speed */
  speed: string
  /** Range */
  range: string
  /** Key features */
  features: string[]
  /** Description */
  description: string
}

const fleet: FleetHelicopter[] = [
  {
    model: 'Airbus H125 (Ecureuil)',
    type: 'Light',
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=600&q=80',
    imageAlt: 'Airbus H125 helicopter in flight',
    capacity: 5,
    speed: '287 km/h',
    range: '660 km',
    features: ['Heated cabin', 'Noise reduction', 'Cargo hook', 'High-altitude performance'],
    description: 'The H125 is the benchmark for single-engine helicopters, renowned for its high-altitude performance in the Himalayas.',
  },
  {
    model: 'Bell 429 GlobalRanger',
    type: 'Light Twin',
    image: 'https://images.unsplash.com/photo-1570459027562-4a47cc2bc3cc?w=600&q=80',
    imageAlt: 'Bell 429 helicopter',
    capacity: 7,
    speed: '278 km/h',
    range: '722 km',
    features: ['Spacious cabin', 'Reduced vibration', 'Glass cockpit', 'Luxury seating'],
    description: 'A light twin-engine helicopter offering the largest cabin in its class, perfect for premium tours.',
  },
  {
    model: 'Robinson R66',
    type: 'Light',
    image: 'https://images.unsplash.com/photo-1592155931584-901ac15763e6?w=600&q=80',
    imageAlt: 'Robinson R66 helicopter',
    capacity: 4,
    speed: '237 km/h',
    range: '601 km',
    features: ['Fuel injection', 'Air conditioning', 'Cargo capacity', 'Low operating cost'],
    description: 'The R66 combines turbine performance with the renowned reliability of the Robinson series.',
  },
]

const tabs = [
  { value: 'all', label: 'All Models' },
  { value: 'Light', label: 'Light' },
  { value: 'Light Twin', label: 'Light Twin' },
] as const

type TabValue = (typeof tabs)[number]['value']

const featureIcons: Record<string, JSX.Element> = {
  'Heated cabin': <Snowflake className="h-4 w-4" />,
  'Noise reduction': <ArmchairIcon className="h-4 w-4" />,
  'Cargo hook': <Luggage className="h-4 w-4" />,
  'Spacious cabin': <ArmchairIcon className="h-4 w-4" />,
  'Reduced vibration': <ArmchairIcon className="h-4 w-4" />,
  'Glass cockpit': <Gauge className="h-4 w-4" />,
  'Luxury seating': <ArmchairIcon className="h-4 w-4" />,
  'Fuel injection': <Gauge className="h-4 w-4" />,
  'Air conditioning': <Snowflake className="h-4 w-4" />,
  'Cargo capacity': <Luggage className="h-4 w-4" />,
  'Low operating cost': <Wifi className="h-4 w-4" />,
  'High-altitude performance': <Gauge className="h-4 w-4" />,
}

/**
 * Fleet showcase section with interactive tab filtering, helicopter cards
 * displaying model details and features, and a link to the full fleet page.
 */
export function Fleet(): JSX.Element {
  const [activeTab, setActiveTab] = useState<TabValue>('all')

  const filtered = activeTab === 'all'
    ? fleet
    : fleet.filter((h) => h.type === activeTab)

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
          <span className="mb-3 inline-block text-xs font-semibold tracking-widest uppercase text-gold-500">
            Our Aircraft
          </span>
          <h2 className="text-3xl font-bold text-navy-900 sm:text-4xl lg:text-5xl">
            Luxury Fleet
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-500">
            Modern, well-maintained helicopters equipped with premium amenities for your safety and comfort.
          </p>
        </motion.div>

        {/* Tab filters */}
        <div className="mb-10 flex justify-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveTab(tab.value)}
              className={`rounded-lg px-5 py-2 text-sm font-medium transition-colors ${
                activeTab === tab.value
                  ? 'bg-navy-700 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Fleet cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((helicopter) => (
              <motion.div
                key={helicopter.model}
                className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-lg"
                layout
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={helicopter.image}
                    alt={helicopter.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full bg-gold-500/20 px-3 py-1 text-xs font-medium text-gold-400 backdrop-blur-sm">
                    {helicopter.type}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-navy-900">
                    {helicopter.model}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
                    {helicopter.description}
                  </p>

                  {/* Specs */}
                  <div className="mt-4 flex gap-4 border-t border-gray-100 pt-4">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Users className="h-4 w-4 text-navy-400" aria-hidden="true" />
                      <span>{helicopter.capacity} seats</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Gauge className="h-4 w-4 text-navy-400" aria-hidden="true" />
                      <span>{helicopter.speed}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {helicopter.features.map((feat) => (
                      <span
                        key={feat}
                        className="inline-flex items-center gap-1 rounded-md bg-navy-50 px-2 py-1 text-xs text-navy-600"
                      >
                        {featureIcons[feat] || null}
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View Full Fleet link */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Button
            variant="outline"
            size="lg"
            className="border-navy-700 text-navy-700 hover:bg-navy-50"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            View Full Fleet
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
