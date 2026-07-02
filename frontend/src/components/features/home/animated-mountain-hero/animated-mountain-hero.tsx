/**
 * Animated Mountain Hero — Modern hero with clean centered typography,
 * gradient overlay, and a refined scroll-down indicator.
 * @module Features/Home/AnimatedMountainHero
 */
'use client';

import { type JSX } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Routes } from '@/constants/routes';

const easeOut = [0.25, 0.46, 0.45, 0.94] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.4 + i * 0.18, ease: easeOut },
  }),
};

const drawLine = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1, delay: 0.4, ease: easeOut },
  },
};

export interface AnimatedMountainHeroProps {
  backgroundImage?: string;
}

export function AnimatedMountainHero({
  backgroundImage = `${process.env.NEXT_PUBLIC_API_BASE_URL}/storage/media/images/original-frontend-image.webp`,
}: AnimatedMountainHeroProps = {}): JSX.Element {
  return (
    <section className="relative flex h-screen min-h-[560px] w-full items-center justify-center overflow-hidden md:h-screen md:min-h-[640px]">
      {/* Background image with slow zoom */}
      <motion.div
        className="absolute inset-0 bg-cover bg-no-repeat"
        style={{ backgroundImage: `url('${backgroundImage}')`, backgroundPosition: 'center center' }}
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: easeOut }}
        aria-hidden="true"
      />

      {/* Gradient overlay for legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/40"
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
              style={{ left, top, width: `${size}px`, height: `${size}px` }}
              animate={{ opacity: [0.1, 0.9, 0.1] }}
              transition={{ duration, repeat: Infinity, delay, ease: 'easeInOut' }}
            />
          )
        })}
      </div>

      {/* Bottom-right heading with faded background */}
      <div className="absolute bottom-8 right-6 z-10 sm:bottom-20 sm:right-12">
        <motion.div
          className="max-w-xs rounded-2xl bg-black/15 px-5 py-4 backdrop-blur-sm sm:max-w-sm sm:px-6 sm:py-5"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
        >
          {/* Animated yellow accent line */}
          <motion.svg
            width="60"
            height="10"
            viewBox="0 0 60 10"
            className="mb-3"
            aria-hidden="true"
          >
            <motion.path
              d="M 2 5 L 58 5"
              stroke="#facc15"
              strokeWidth="2"
              strokeLinecap="round"
              variants={drawLine}
              initial="hidden"
              animate="visible"
            />
          </motion.svg>

          <motion.h1
            className="text-left text-base font-extralight tracking-tight text-white sm:text-lg md:text-xl lg:text-2xl"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            <span className="block font-light">From Trails To Summit</span>
            <span className="mt-1 block whitespace-nowrap font-semibold tracking-tight">
              Adventures for Every Explorer
            </span>
          </motion.h1>

          <motion.p
            className="mt-3 text-left text-xs font-light italic text-white/80 sm:text-sm"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
          >
            Experience Nepal On Your Way
          </motion.p>

          <motion.div
            className="mt-4 flex flex-wrap items-center justify-start gap-2"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
          >
            <Link
              href={Routes.PEAK_CLIMBING}
              className="inline-flex items-center gap-2 rounded-full border-2 border-yellow bg-yellow px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-yellow/90 sm:text-sm"
            >
              Explore Peak Climbing
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom-center scroll indicator */}
      <motion.button
        type="button"
        onClick={() => {
          const next = document.getElementById('activity-path');
          next?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="absolute inset-x-0 bottom-4 z-10 hidden justify-center sm:bottom-6 sm:flex"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        custom={3}
        aria-label="Scroll to next section"
      >
        <motion.div
          className="flex h-16 w-16 items-center justify-center rounded-full border border-white/60 sm:h-20 sm:w-20"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-7 w-7 text-white sm:h-8 sm:w-8" strokeWidth={1.5} />
        </motion.div>
      </motion.button>
    </section>
  )
}
