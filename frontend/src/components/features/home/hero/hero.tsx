/**
 * Hero Section — Full-screen hero for the Yakspirit Adventures homepage.
 * @module Features/Home/Hero
 * @description Visually rich, relevant hero with a dramatic Himalayan
 * helicopter backdrop, animated headline, CTAs, and a floating stats bar.
 */

'use client'

import { useRef, type JSX } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Shield, Users, MapPin, Star, ArrowRight, Phone, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button/button'
import { Routes } from '@/constants/routes'
import { siteConfig } from '@/config/site'

const stats = [
  { label: 'Years Experience', value: 15, icon: Shield },
  { label: 'Tours Completed', value: 5200, icon: MapPin },
  { label: 'Happy Customers', value: 12400, icon: Users },
  { label: 'Destinations', value: 28, icon: Star },
] as const

const easeOut = [0.25, 0.46, 0.45, 0.94] as const

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: easeOut },
  }),
}

/**
 * Full-screen hero with parallax background image, animated headline,
 * dual CTAs, and a floating stats bar.
 */
export function Hero(): JSX.Element {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-start justify-center overflow-hidden"
    >
      {/* Parallax background image with layered gradient overlay */}
      <motion.div
        className="absolute inset-0 -z-20"
        style={{ y: backgroundY }}
      >
        <img
          src={`${process.env.NEXT_PUBLIC_API_BASE_URL}/storage/media/images/original-frontend-image.webp`}
          alt="Helicopter flying above the Himalayas near Everest Base Camp"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
      </motion.div>



      {/* Animated particle accents */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => {
          const left = `${((i * 37) % 100).toFixed(2)}%`
          const top = `${((i * 53) % 100).toFixed(2)}%`
          const duration = 2 + (i % 4)
          const delay = (i % 5) * 0.4
          return (
            <motion.div
              key={i}
              className="absolute h-1 w-1 rounded-full bg-yellow/40"
              style={{ left, top }}
              animate={{
                opacity: [0.2, 0.9, 0.2],
                scale: [1, 1.6, 1],
              }}
              transition={{
                duration,
                repeat: Infinity,
                delay,
              }}
            />
          )
        })}
      </div>

      {/* Dark overlay behind text area */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-black/50 via-black/30 to-transparent lg:w-1/2 lg:via-black/40" />

      {/* Main hero content */}
      <motion.div
        className="relative z-10 flex w-full max-w-6xl flex-col items-start px-4 text-left lg:w-1/2 lg:pl-16"
        style={{ opacity }}
      >
        {/* Trust badge */}
        <motion.div
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-yellow/30 bg-yellow/10 px-4 py-1.5 backdrop-blur-sm self-start"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow" />
          </span>
          <span className="text-xs font-medium tracking-widest uppercase text-yellow">
            Nepal&apos;s Premium Helicopter Fleet
          </span>
        </motion.div>

        {/* Animated headline */}
        <motion.h1
          className="max-w-5xl text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
        >
          Experience{' '}
          <span className="bg-gradient-to-r from-yellow via-yellow to-yellow bg-clip-text text-transparent">
            Everest
          </span>{' '}
          From the Sky
        </motion.h1>

        <motion.p
          className="mt-6 max-w-2xl text-left text-base leading-relaxed text-gray-200 sm:text-lg md:text-xl"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
        >
          Luxury Trekkings, private charters, and aerial pilgrimages across the
          Himalayas — Everest, Annapurna, Langtang, and beyond.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="mt-10 flex flex-col items-start gap-4 sm:flex-row"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
        >
          <Button
            asChild
            variant="primary"
            size="xl"
            className="min-w-[200px] bg-yellow font-semibold text-white"
          >
            <Link href={Routes.TREKKING}>
              Explore Tours
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="xl"
            className="min-w-[200px] border-2 border-white bg-transparent font-semibold text-white"
          >
            <Link href={Routes.PLAN_YOUR_TRIP}>Plan Your Trip</Link>
          </Button>
        </motion.div>

        {/* Quick contact pill */}
        <motion.a
          href={`tel:${siteConfig.phone}`}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
        >
          <Phone className="h-4 w-4 text-yellow" />
          <span>Questions? Call us anytime</span>
        </motion.a>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-28 left-1/2 -translate-x-1/2 sm:bottom-32"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
      >
        <Link
          href="#tours"
          className="flex flex-col items-center gap-1 text-white/70 transition-colors hover:text-white"
        >
          <span className="text-xs uppercase tracking-widest">Discover</span>
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </Link>
      </motion.div>

      {/* Compact horizontal stats card at bottom right */}
      <motion.div
        className="absolute bottom-6 right-4 z-10 hidden rounded-xl border border-white/15 bg-white/10 p-1.5 shadow-xl shadow-black/30 backdrop-blur-2xl sm:right-6 sm:block lg:bottom-10 lg:right-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <div className="flex divide-x divide-white/10">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="flex min-w-[80px] flex-col items-center gap-1 px-3 py-2 text-center sm:min-w-[90px] sm:px-4 sm:py-3"
              >
                <Icon className="h-3.5 w-3.5 text-yellow" aria-hidden="true" />
                <span className="text-base font-bold text-white sm:text-lg">
                  {stat.value.toLocaleString('en-IN')}+
                </span>
                <span className="text-[9px] font-medium uppercase tracking-wider text-gray-300 sm:text-[10px]">
                  {stat.label}
                </span>
              </div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
