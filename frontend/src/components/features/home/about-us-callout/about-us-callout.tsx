/**
 * AboutUsCallout — Modern 2-column callout section for the home page.
 * @module Features/Home/AboutUsCallout
 * @description A modern "About Us" preview section with an image +
 * decorative element on the left, and title + description + CTA on the right.
 * Designed to sit before the Popular Trekking section.
 */

'use client'

import { type JSX } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Compass, Mountain } from 'lucide-react'
import { Routes } from '@/constants/routes'
import { placeholderImages } from '@/config/demo-images'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
}

export function AboutUsCallout(): JSX.Element {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left column: image + decorative elements */}
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Main image with decorative border */}
            <div className="relative">
              {/* Outer decorative ring */}
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-gold-400/30 via-transparent to-navy-400/30 blur-md" aria-hidden="true" />

              {/* Main image container */}
              <div className="relative aspect-[4/3.5] overflow-hidden rounded-3xl border-4 border-white shadow-2xl">
                <Image
                  src={placeholderImages.tour}
                  alt="Yakspirit Adventures team on a Himalayan trek"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />

                {/* Multi-layer gradient overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-navy-900/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-tr from-gold-500/10 via-transparent to-transparent" />

                {/* Top-right corner badge */}
                <div className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-gold-500/95 px-3 py-1.5 shadow-lg">
                  <Sparkles className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                  <span className="text-[10px] font-bold text-white uppercase tracking-wider">
                    Trusted
                  </span>
                </div>

                {/* Bottom content overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 shadow-lg backdrop-blur-sm">
                      <Compass className="h-3.5 w-3.5 text-gold-500" aria-hidden="true" />
                      <span className="text-[10px] font-bold text-navy-900 uppercase tracking-wider">
                        Since 2009
                      </span>
                    </div>
                    <div className="rounded-full bg-navy-900/80 px-3 py-1.5 backdrop-blur-sm">
                      <span className="text-[10px] font-bold text-white uppercase tracking-wider">
                        Nepal
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative floating shapes */}
              <div className="pointer-events-none absolute -top-8 -right-8 h-32 w-32 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 opacity-20 blur-2xl" aria-hidden="true" />
              <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-gradient-to-tr from-navy-400 to-navy-600 opacity-20 blur-2xl" aria-hidden="true" />

              {/* Small floating decorative dots */}
              <div className="pointer-events-none absolute -top-2 right-1/4 h-3 w-3 rounded-full bg-gold-500 opacity-60" aria-hidden="true" />
              <div className="pointer-events-none absolute bottom-1/3 -left-2 h-2 w-2 rounded-full bg-navy-500 opacity-60" aria-hidden="true" />

              {/* Floating stat card - top right */}
              <motion.div
                className="absolute -top-6 -right-4 hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-xl sm:block"
                initial={{ opacity: 0, y: 20, rotate: -5 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 text-white shadow-inner">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xl font-extrabold text-navy-900">15+</p>
                    <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                      Years
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating stat card - bottom left */}
              <motion.div
                className="absolute -bottom-6 -left-4 hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-xl sm:block"
                initial={{ opacity: 0, y: 20, rotate: 5 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-navy-700 to-navy-900 text-white shadow-inner">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-5 w-5"
                    >
                      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xl font-extrabold text-navy-900">5K+</p>
                    <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                      Travelers
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right column: title, description, CTA */}
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.span
              className="mb-3 inline-block text-xs font-semibold tracking-widest uppercase text-gold-500"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
            >
              About Us
            </motion.span>

            <motion.h2
              className="text-3xl font-extrabold leading-tight text-navy-900 capitalize sm:text-4xl"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
            >
              Crafting unforgettable
              <br />
              Himalayan journeys
            </motion.h2>

            <motion.p
              className="mt-5 font-poppins text-base leading-relaxed text-gray-700"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={2}
            >
              For over 15 years, Yakspirit Adventures has been crafting
              personalized Himalayan experiences — from iconic Everest Base Camp
              treks to hidden gems in Manaslu and Mustang. Our local experts,
              sustainable practices, and small-group philosophy ensure every
              journey is safe, authentic, and truly unforgettable.
            </motion.p>

            <motion.ul
              className="mt-6 space-y-3"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={3}
            >
              {[
                'Certified local guides with deep regional knowledge',
                'Small groups for personalized attention',
                'Sustainable and responsible tourism practices',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2 font-poppins text-base leading-relaxed text-gray-700">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </motion.ul>

            <motion.div
              className="mt-8"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={4}
            >
              <Link
                href={Routes.ABOUT}
                className="group inline-flex items-center gap-2 rounded-lg bg-gold-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#ca3719] hover:shadow-xl"
              >
                Learn More About Us
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
