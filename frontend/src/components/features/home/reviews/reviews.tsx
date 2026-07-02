/**
 * Customer Reviews — Two-column section.
 * @module Features/Home/Reviews
 * @description Title centered above. Left column shows customer avatar,
 * right column shows the review content (stars, text, name, location).
 * Reviews auto-rotate, pause on hover, with manual navigation.
 */

'use client'

import { useState, useEffect, useCallback, type JSX } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { teamImages } from '@/config/demo-images'

const easeOut = [0.25, 0.46, 0.45, 0.94] as const

interface Review {
  name: string
  location: string
  avatar: string
  text: string
  rating: number
  date: string
  image: string
}

export interface ReviewsProps {
  reviews?: Array<{
    name: string;
    location?: string;
    text: string;
    rating?: number;
    image?: string;
    date?: string;
  }>;
}

const reviews: Review[] = [
  {
    name: 'Sarah Johnson',
    location: 'New York, USA',
    avatar: '',
    text: 'The Everest Base Camp trek was absolutely breathtaking! Every step of the journey was magical. Standing at Kala Patthar with Everest towering above us is something I will never forget.',
    rating: 5,
    date: '2025-11-15',
    image: teamImages.rajan,
  },
  {
    name: 'Rajesh Sharma',
    location: 'Mumbai, India',
    avatar: '',
    text: 'Professional, safe, and incredibly well-organized. The Annapurna Base Camp trek exceeded all expectations. Our guide was knowledgeable and shared stories of every peak along the way.',
    rating: 5,
    date: '2025-10-28',
    image: teamImages.sunita,
  },
  {
    name: 'Emma Williams',
    location: 'London, UK',
    avatar: '',
    text: 'Summiting Island Peak was the highlight of my life. The climbing guides were experienced, the team was supportive, and the views from the top were absolutely unreal.',
    rating: 5,
    date: '2025-09-12',
    image: teamImages.prakash,
  },
  {
    name: 'Tashi Dorje',
    location: 'Kathmandu, Nepal',
    avatar: '',
    text: 'The Annapurna Circuit mountain biking adventure was thrilling! From dusty trails to dramatic descents, every day brought a new challenge and a new reward.',
    rating: 5,
    date: '2025-11-02',
    image: teamImages.mingma,
  },
  {
    name: 'Michael Chen',
    location: 'Singapore',
    avatar: '',
    text: 'From booking to summit, everything was seamless. The Langtang Valley trek was beautifully organized, the teahouses were cozy, and the mountain views were world-class.',
    rating: 5,
    date: '2025-08-20',
    image: teamImages.dorje,
  },
]

const AUTO_ROTATE_INTERVAL = 5000

export function Reviews({ reviews: customReviews }: ReviewsProps = {}): JSX.Element {
  const reviewList: Review[] = customReviews && customReviews.length > 0
    ? customReviews.map((r, i) => ({
        name: r.name,
        location: r.location ?? '',
        avatar: '',
        text: r.text,
        rating: r.rating ?? 5,
        date: r.date ?? '',
        image: r.image || teamImages.rajan,
      }))
    : reviews;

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
      setCurrent((prev) => (prev + 1) % reviewList.length)
    }, AUTO_ROTATE_INTERVAL)
    return () => clearInterval(timer)
  }, [isPaused, reviewList.length])

  const review = reviewList[current]

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir < 0 ? 40 : -40 }),
  }

  return (
    <section className="overflow-hidden bg-secondary border-y border-white/20 px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Content: left avatar, right testimonial */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_2fr] lg:gap-10">
          {/* Left column: customer image */}
          <motion.div
            className="order-1 flex justify-center"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: easeOut }}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/20 sm:aspect-[3/4]">
              <Image
                src={review.image}
                alt={`${review.name} - customer`}
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow text-sm font-bold text-white">
                  {review.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{review.name}</p>
                  <p className="text-xs text-white/70">{review.location}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column: review */}
          <motion.div
            className="order-2"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.1 }}
          >
            {/* Section heading (right column) */}
            <motion.div
              className="mb-14 text-left"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: easeOut }}
            >
              <span className="inline-block text-xs font-semibold tracking-widest uppercase text-yellow">
                Testimonials
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                Journeys Through Their Eyes
              </h2>
              <div className="mt-3 h-0.5 w-40 bg-gradient-to-r from-yellow to-transparent" aria-hidden="true" />
            </motion.div>

            <div
              className="relative min-h-[280px]"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: easeOut }}
                  className="flex h-full flex-col"
                >
                  {/* Stars */}
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${i < review.rating ? 'fill-yellow text-yellow' : 'text-white/20'}`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  {/* Review text */}
                  <blockquote className="mt-6 text-xl font-medium leading-relaxed text-white sm:text-2xl">
                    &ldquo;{review.text}&rdquo;
                  </blockquote>

                  {/* Name and location */}
                  <div className="mt-6">
                    <cite className="not-italic text-base font-bold text-white">
                      {review.name}
                    </cite>
                    <span className="mx-2 text-white/50">·</span>
                    <span className="text-sm text-white/70">{review.location}</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="mt-8 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => goTo((current - 1 + reviewList.length) % reviewList.length)}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-all hover:border-yellow hover:text-yellow"
                    aria-label="Previous review"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo((current + 1) % reviewList.length)}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-all hover:border-yellow hover:text-yellow"
                    aria-label="Next review"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <Quote className="h-10 w-10 text-yellow/30" aria-hidden="true" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
