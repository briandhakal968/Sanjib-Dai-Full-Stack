/**
 * Customer Reviews — Two-column section.
 * @module Features/Home/Reviews
 * @description Left column shows the section title and description.
 * Right column shows the review (with avatar, stars, text, name, location).
 * Reviews auto-rotate, pause on hover, with manual navigation (dots).
 */

'use client'

import { useState, useEffect, useCallback, type JSX } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, Sparkles } from 'lucide-react'
import { Avatar } from '@/components/ui/avatar/avatar'

const easeOut = [0.25, 0.46, 0.45, 0.94] as const

interface Review {
  /** Reviewer name */
  name: string
  /** Reviewer location */
  location: string
  /** Avatar image URL */
  avatar: string
  /** Review text */
  text: string
  /** Rating out of 5 */
  rating: number
  /** Review date (ISO string) */
  date: string
}

const reviews: Review[] = [
  {
    name: 'Sarah Johnson',
    location: 'New York, USA',
    avatar: '',
    text: 'The Everest Trekking was absolutely breathtaking! From the moment we took off, every second was magic. Landing at Kala Patthar with Everest towering above us is something I will never forget.',
    rating: 5,
    date: '2025-11-15',
  },
  {
    name: 'Rajesh Sharma',
    location: 'Mumbai, India',
    avatar: '',
    text: 'Professional, safe, and incredibly well-organized. The Annapurna flight exceeded all expectations. Our pilot was knowledgeable and pointed out every peak along the way.',
    rating: 5,
    date: '2025-10-28',
  },
  {
    name: 'Emma Williams',
    location: 'London, UK',
    avatar: '',
    text: 'Celebrated our anniversary with the Pokhara Valley tour. Champagne at sunset over the Himalayas — pure perfection. The team made it so special.',
    rating: 5,
    date: '2025-09-12',
  },
  {
    name: 'Tashi Dorje',
    location: 'Kathmandu, Nepal',
    avatar: '',
    text: 'As a local, I thought I had seen it all. But seeing Langtang from the air showed me a whole new perspective. Proud to recommend Yakspirit Adventures to visitors.',
    rating: 5,
    date: '2025-11-02',
  },
  {
    name: 'Michael Chen',
    location: 'Singapore',
    avatar: '',
    text: 'Impeccable service from booking to landing. The helicopter was spotless, the pilot was experienced, and the views of Everest were world-class. Worth every penny.',
    rating: 5,
    date: '2025-08-20',
  },
]

const AUTO_ROTATE_INTERVAL = 5000

/**
 * Two-column reviews section.
 * Left column: section title + description.
 * Right column: rotating review card with avatar, stars, text, name, location.
 */
export function Reviews(): JSX.Element {
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [direction, setDirection] = useState(0)

  const goTo = useCallback((index: number) => {
    setDirection(index > current ? 1 : -1)
    setCurrent(index)
  }, [current])

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setDirection(1)
      setCurrent((prev) => (prev + 1) % reviews.length)
    }, AUTO_ROTATE_INTERVAL)
    return () => clearInterval(timer)
  }, [isPaused])

  const review = reviews[current]
  const averageRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)

  const variants = {
    enter: (dir: number) => ({
      y: dir > 0 ? 30 : -30,
      opacity: 0,
    }),
    center: {
      y: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      y: dir < 0 ? 30 : -30,
      opacity: 0,
    }),
  }

  return (
    <section className="bg-navy-900 px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left column: title and description */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: easeOut }}
          >
            <span className="mb-3 inline-block text-xs font-semibold tracking-widest uppercase text-gold-500">
              Testimonials
            </span>
            <h2 className="text-3xl font-extrabold leading-tight text-white capitalize sm:text-4xl">
              What Our Guests Say
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-300">
              Real experiences from travelers who have explored the Himalayas
              with us. Their words reflect the experiences, the landscapes, and
              the memories that make every journey unforgettable.
            </p>

            {/* Rating summary */}
            <div className="mt-6 flex items-center gap-4">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-gold-500 text-gold-500"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <div className="text-white">
                <span className="text-2xl font-extrabold">{averageRating}</span>
                <span className="ml-1 text-sm text-gray-400">/ 5 average</span>
              </div>
            </div>

            <p className="mt-2 text-sm text-gray-400">
              Based on {reviews.length}+ verified traveler reviews
            </p>

            {/* Dots navigation */}
            <div className="mt-8 flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === current
                      ? 'w-8 bg-gold-500'
                      : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
          </motion.div>

          {/* Right column: review card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.1 }}
          >
            <div
              className="relative min-h-[420px] overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm sm:p-10"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Decorative quote icon */}
              <Quote className="absolute top-6 right-6 h-16 w-16 text-gold-500/10" aria-hidden="true" />

              {/* Sparkle decorations */}
              <Sparkles className="absolute top-8 left-8 h-5 w-5 text-gold-500/30" aria-hidden="true" />

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: easeOut }}
                  className="relative flex h-full flex-col"
                >
                  {/* Avatar + Rating row */}
                  <div className="flex items-center gap-4">
                    <Avatar
                      src={review.avatar || undefined}
                      alt={review.name}
                      size="lg"
                      fallback={review.name.split(' ').map(n => n[0]).join('')}
                    />
                    <div>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${i < review.rating ? 'fill-gold-500 text-gold-500' : 'fill-white/10 text-white/10'}`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <p className="mt-1 text-xs text-gray-400">
                        {new Date(review.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                      </p>
                    </div>
                  </div>

                  {/* Review text */}
                  <blockquote className="mt-6 text-lg leading-relaxed text-gray-100 sm:text-xl">
                    &ldquo;{review.text}&rdquo;
                  </blockquote>

                  {/* Name and location */}
                  <div className="mt-auto pt-6">
                    <cite className="not-italic text-lg font-bold text-white">
                      {review.name}
                    </cite>
                    <span className="mx-2 text-gray-500">·</span>
                    <span className="text-sm text-gray-400">{review.location}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
