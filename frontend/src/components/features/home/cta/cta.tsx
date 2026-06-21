/**
 * Call to Action — Full-width banner with background image and dual CTAs.
 * @module Features/Home/CTA
 * @description Large CTA section with a parallax background image, gradient
 * overlay, headline, subtitle, and two action buttons (Book Now / Contact Us).
 * Uses framer-motion for scroll-triggered entrance animations.
 */

'use client'

import { useRef, type JSX } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'

const easeOut = [0.25, 0.46, 0.45, 0.94] as const
import { Button } from '@/components/ui/button/button'

/**
 * Full-width call-to-action banner with parallax scrolling background,
 * animated headline, subtitle, and two CTA buttons — "Book Now" (primary,
 * gold) and "Contact Us" (secondary, outline).
 */
export function CTA(): JSX.Element {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['-20%', '20%'])

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[500px] items-center justify-center overflow-hidden"
    >
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 -z-10"
        style={{ y: backgroundY }}
      >
        <img
          src="https://images.unsplash.com/photo-1552799446-159ba9523315?w=1920&q=80"
          alt="Helicopter over Himalayan landscape"
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/85 to-navy-900/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easeOut }}
        >
          {/* Decorative element */}
          <div className="mb-6 flex justify-center">
            <div className="h-1 w-16 rounded-full bg-gold-500" />
          </div>

          <h2 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Ready for the Adventure{' '}
            <span className="text-gold-400">of a Lifetime?</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-lg text-gray-300">
            Book your Trekking today and experience Nepal like never before.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              variant="primary"
              size="xl"
              className="min-w-[200px] bg-gold-500 text-navy-900 hover:bg-gold-400 font-semibold shadow-lg shadow-gold-500/25"
              rightIcon={<ArrowRight className="h-5 w-5" />}
            >
              Book Now
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="min-w-[200px] border-white/30 text-white hover:bg-white/10"
              leftIcon={<Phone className="h-5 w-5" />}
            >
              Contact Us
            </Button>
          </div>

          <p className="mt-6 text-sm text-gray-400">
            No payment required to inquire. Free cancellation up to 72 hours before departure.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
