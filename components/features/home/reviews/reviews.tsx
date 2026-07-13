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
    name: 'Gaia Miglietti',
    location: 'Italy',
    avatar: '',
    text: 'My trip to Tsum Valley with Sanjib and his team was an unforgettable experience that will stay with me forever. Everything was well organized, and the team\'s professionalism, local knowledge, and genuine care made the journey truly special. The adventure has inspired me to return to Nepal, and I\'m already planning my next trip—with the goal of climbing a 6,000-meter peak. I highly recommend Sanjib and his team to anyone looking for a safe, memorable, and authentic Himalayan adventure.',
    rating: 5,
    date: '2026-06-15',
    image: '/testimonials/testimonial-1.webp',
  },
  {
    name: 'Valentina Zocca',
    location: 'Italy',
    avatar: '',
    text: 'Sanjib with his team from Yak Spirit Adventures bring in you in the very heart of Nepal: he is able to understand what you are looking for, create tailor-made experiences that fit your curiosity, mediate with the locals. Both if you are looking for an unforgettable adventure in the Himalayas or for a cultural dive in the Kathmandu valley, Sanjib is the perfect person to help you organise and to lead your tour. I have been to Nepal I think 8 times now and I was lucky to meet Sanjib on my first stay and have him as an ally ever since.',
    rating: 5,
    date: '2025-12-20',
    image: '/about/ready-to-explore.webp',
  },
  {
    name: 'Roger & Edna Kauffman',
    location: 'Canberra, ACT, Australia',
    avatar: '',
    text: 'Our cycling journey from Lhasa, Tibet, to Kathmandu, Nepal, was an unforgettable experience. From the moment we arrived, Sanjib Basnet and his team at Himalaya Mountainbikes ensured every aspect of the trip was professionally organized. The excellent bikes, reliable support vehicles, delicious meals, and outstanding guidance made the adventure enjoyable and worry-free. As an older group of cyclists, we especially appreciated Sanjib\'s attention to our pace, safety, and comfort throughout the journey. His mechanical expertise and ability to handle every situation with professionalism gave us complete confidence. Having completed many long-distance cycling adventures, including rides across Australia, we can honestly say this was one of the best-organized and most memorable trips we have ever experienced. Thank you, Sanjib, for your exceptional leadership, friendship, and unforgettable memories.',
    rating: 5,
    date: '2026-07-01',
    image: '/testimonials/roger-edna.webp',
  },
  {
    name: 'Alessandro & Federicia',
    location: 'Italy',
    avatar: '',
    text: 'Our honeymoon trip to Nepal was a truly special and unforgettable experience, and choosing the Langtang Valley Trek made it even more memorable. Since this was such an important moment in our lives, we wanted everything to be well organized, without any hassle or misunderstandings. From the very beginning, Sanjib and his team took care of every detail with great professionalism, kindness, and attention. Everything was arranged perfectly, allowing us to relax and fully enjoy the beauty of the mountains and the warmth of the local people. We are sincerely grateful to Sanjib and his team for making our honeymoon so smooth and stress-free. We highly recommend them to anyone looking for a reliable, professional, and friendly trekking company in Nepal. Thank you for giving us memories that we will cherish forever!',
    rating: 5,
    date: '2026-07-01',
    image: '/testimonials/alessandro-federicia.webp',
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
                  <blockquote className="mt-6 text-lg font-medium leading-relaxed text-white sm:text-xl">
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
