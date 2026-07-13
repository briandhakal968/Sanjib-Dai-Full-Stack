/**
 * Why Choose Us — Key strengths section for Yakspirit Adventures.
 * @module Features/Home/WhyChooseUs
 * @description Two-column layout: left side shows an image collage with
 * decorative diamond overlays, right side shows a bold heading followed by
 * three circular icon features (mirroring a "core strengths" service layout).
 */

'use client'

import { type JSX } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Mountain, Map, ShieldCheck } from 'lucide-react'
import { placeholderImages } from '@/config/demo-images'

const easeOut = [0.25, 0.46, 0.45, 0.94] as const

const strengths = [
  {
    icon: Mountain,
    title: 'Expert Local Guides',
    description:
      'Certified Sherpas and guides with deep Himalayan knowledge lead every trek with safety, skill, and heart.',
  },
  {
    icon: Map,
    title: 'Tailored Itineraries',
    description:
      'Custom-crafted routes and flexible pacing that match your adventure goals, fitness, and travel style.',
  },
  {
    icon: ShieldCheck,
    title: '24/7 Support & Safety',
    description:
      'Round-the-clock assistance, real-time monitoring, and emergency readiness on every Himalayan journey.',
  },
] as const

/**
 * "The Yakspirit Difference" — key strengths section with
 * a left-side image collage and three icon features on the right.
 */
export function WhyChooseUs(): JSX.Element {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left: Image collage with diamond overlays */}
        <motion.div
          className="relative mx-auto w-full max-w-md lg:max-w-none"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: easeOut }}
        >
          <div className="relative aspect-[4/5] w-[78%] overflow-hidden rounded-[24px]">
            <Image
              src={placeholderImages.tour}
              alt="Yakspirit Adventures team guiding trekkers through the Himalayas"
              fill
              sizes="(max-width: 1024px) 70vw, 35vw"
              className="object-cover"
            />
          </div>

          <div className="absolute -right-[6%] top-1/2 z-10 hidden aspect-square w-[48%] -translate-y-1/2 overflow-hidden rounded-full border-[8px] border-white shadow-xl lg:block">
            <Image
              src={placeholderImages.destination}
              alt="Himalayan landscape with trekkers"
              fill
              sizes="(max-width: 1024px) 30vw, 18vw"
              className="object-cover"
            />
          </div>

          <span
            aria-hidden="true"
            className="absolute -top-6 -left-6 h-24 w-24 rotate-45 rounded-[14px] border-[6px] border-white bg-emerald-500 shadow-md"
          />
          <span
            aria-hidden="true"
            className="absolute -right-4 -bottom-6 hidden h-20 w-20 rotate-45 rounded-[12px] border-[6px] border-white bg-sky-500 shadow-md lg:block"
          />
        </motion.div>

        {/* Right: Heading + 3 circular strength features */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: easeOut }}
        >
          <h2 className="text-3xl font-extrabold leading-tight text-navy sm:text-4xl lg:text-[2.6rem]">
            Our <span className="text-yellow">Core Strength</span>
          </h2>

          <p className="mt-5 text-base font-medium leading-relaxed text-text">
            Three pillars that power every adventure with Yakspirit — guiding
            your Himalayan experience with safety, authenticity, and care.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {strengths.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  className="flex flex-col items-center text-center"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: i * 0.12, ease: easeOut }}
                >
                  <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full border-2 border-emerald-200 bg-emerald-50 transition-transform duration-300 hover:scale-105">
                    <Icon
                      className="h-10 w-10 text-emerald-600"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-base font-extrabold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-text">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
