'use client'

import { type JSX } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Routes } from '@/constants/routes'
import { placeholderImages } from '@/config/demo-images'

const easeOut = [0.25, 0.46, 0.45, 0.94] as const

export function AboutUsCallout(): JSX.Element {
  return (
    <section className="overflow-hidden bg-white px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <motion.div
        className="mx-auto max-w-7xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.7, ease: easeOut }}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-12">
          {/* Left: Images */}
          <div className="relative order-1 lg:order-1">
            <div className="relative w-[80%]">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[20%]">
                <Image
                  src="/about/about-main.jpeg"
                  alt="Yakspirit Adventures team on a Himalayan trek"
                  fill
                  sizes="(max-width: 1024px) 80vw, 40vw"
                  className="rounded-[20%] object-cover"
                />
              </div>
              <div className="absolute -right-[18%] top-1/2 z-10 aspect-[2/3] w-[55%] -translate-y-1/2 overflow-hidden rounded-full border-[10px] border-white lg:-right-[24%] lg:w-[50%]">
                <Image
                  src="/about/about-image.jpeg"
                  alt="Mountain landscape"
                  fill
                  sizes="20vw"
                  className="rounded-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="order-2 lg:order-2">
            <span className="mb-4 inline-block rounded-full bg-yellow/10 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase text-yellow">
              About Us
            </span>

            <h2 className="text-2xl font-extrabold leading-tight text-navy sm:text-3xl lg:text-4xl">
              Crafting unforgettable
              <br />
              Himalayan journeys
            </h2>

            <p className="mt-6 text-base font-medium leading-relaxed text-text">
              For over 19 years, Yakspirit Adventures has been crafting
              personalized Himalayan experiences — from iconic Everest Base Camp
              treks to hidden gems in Manaslu and Mustang. Our local experts,
              sustainable practices, and small-group philosophy ensure every
              journey is safe, authentic, and truly unforgettable.
            </p>

            <p className="mt-4 text-base font-medium leading-relaxed text-text">
              Every itinerary is led by certified local guides with deep
              regional knowledge, kept intentionally small for personalized
              attention, and built on sustainable and responsible tourism
              practices that respect the mountains and the communities we visit.
            </p>

            <div>
              <Link
                href={Routes.ABOUT}
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-yellow px-6 py-3 text-sm font-semibold text-white"
              >
                Learn More About Us
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
