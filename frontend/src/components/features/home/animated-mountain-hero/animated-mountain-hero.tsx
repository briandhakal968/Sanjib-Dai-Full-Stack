/**
 * Animated Mountain Hero — Modern hero with 3 transparent mountain
 * silhouettes that animate in one at a time.
 * @module Features/Home/AnimatedMountainHero
 * @description A modern hero section placed above the existing homepage hero.
 * Features 3 layered transparent mountain SVG silhouettes that fade and slide
 * in sequentially (first, then second, then third) to create depth, plus a
 * subtle parallax background and animated headline.
 */

'use client';

import { type JSX } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button/button';
import { Routes } from '@/constants/routes';

/**
 * (The layered mountain array has been removed. The hero now uses only the
 * main background image and a small foreground image at the bottom right.)
 */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.3 + i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

export function AnimatedMountainHero(): JSX.Element {
  return (
    <section className="relative flex h-screen min-h-[640px] w-full items-center justify-center overflow-hidden">
      {/* Main background image - with slow zoom animation, custom position above center */}
      <motion.div
        className="absolute inset-0 bg-cover bg-no-repeat"
        style={{
          backgroundImage: "url('/storage/media/images/image.JPG')",
          backgroundPosition: 'center 35%',
        }}
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      />

      {/* Dark gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />

      {/* Sun / glow */}
      <motion.div
        className="absolute left-1/2 top-[20%] h-40 w-40 -translate-x-1/2 rounded-full bg-gradient-to-br from-gold-300/40 via-gold-400/20 to-transparent blur-2xl"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
        aria-hidden="true"
      />

      {/* Twinkling stars */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {Array.from({ length: 30 }).map((_, i) => {
          const left = `${((i * 41) % 100).toFixed(2)}%`
          const top = `${((i * 19) % 60).toFixed(2)}%`
          const size = 1 + ((i * 7) % 3)
          const duration = 2.5 + ((i * 13) % 5) * 0.4
          const delay = (i % 7) * 0.3
          return (
            <motion.span
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                left,
                top,
                width: `${size}px`,
                height: `${size}px`,
              }}
              animate={{ opacity: [0.1, 0.9, 0.1] }}
              transition={{
                duration,
                repeat: Infinity,
                delay,
                ease: 'easeInOut',
              }}
            />
          )
        })}
      </div>

      {/* Top content - headline (centered at the top) */}
      <div className="absolute inset-x-0 top-0 z-10 flex flex-col items-center px-4 pt-20 text-center sm:px-6 sm:pt-24 lg:px-8 lg:pt-32">
        <motion.h1
          className="max-w-md text-4xl font-extrabold leading-tight text-white drop-shadow-lg capitalize sm:max-w-lg sm:text-5xl"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
        >
          Your next{' '}
          <span className="bg-gradient-to-r from-gold-200 via-gold-400 to-gold-500 bg-clip-text text-transparent">
            adventure
          </span>{' '}
          starts here
        </motion.h1>
      </div>

      {/* Bottom content - badge + description + CTAs (aligned to the bottom left) */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-start px-6 pb-24 sm:px-10 sm:pb-28 lg:px-16 lg:pb-32">
        <motion.div
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-500/10 px-4 py-1.5 backdrop-blur-sm"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
        >
          <Sparkles className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
          <span className="text-xs font-medium tracking-widest uppercase text-gold-200">
            Welcome to the Himalayas
          </span>
        </motion.div>

        <motion.p
          className="max-w-sm text-left text-sm leading-relaxed text-gray-200 sm:text-base"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
        >
          Discover hand-picked trekking, peak climbing, and mountain biking
          journeys across Nepal.
        </motion.p>

        <motion.div
          className="mt-6 flex flex-col items-start gap-3 sm:flex-row"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
        >
          <Button
            asChild
            size="md"
            className="bg-gold-500 font-semibold text-white shadow-lg shadow-gold-500/25 hover:bg-gold-400 hover:text-white"
          >
            <Link href={Routes.TREKKING}>
              Explore Trekking
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="md"
            className="border-white/30 bg-white font-semibold text-black hover:bg-white/90 hover:text-black"
          >
            <Link href={Routes.PLAN_YOUR_TRIP}>Plan Your Trip</Link>
          </Button>
        </motion.div>
      </div>

      {/* Subtle ground gradient at the very bottom */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-900/60 to-transparent" />

      {/* Foreground image at bottom right corner - 700px wide, earlier animation */}
      <motion.div
        className="pointer-events-none absolute bottom-0 right-0 z-[7] hidden w-[700px] sm:block"
        style={{ height: '700px' }}
        initial={{ opacity: 0, x: 80, y: 40 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1.6, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        aria-hidden="true"
      >
        <img
          src="/storage/media/images/untitled-design.png"
          alt="Right foreground mountain"
          className="h-full w-full object-contain object-bottom"
        />
      </motion.div>
    </section>
  )
}
