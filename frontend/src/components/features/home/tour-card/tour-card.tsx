'use client'

import { type JSX } from 'react'
import { motion } from 'framer-motion'
import { Clock, Mountain, Star } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card/card'
import { Badge } from '@/components/ui/badge/badge'

export interface TourCardData {
  id: string
  title: string
  slug: string
  image: string
  imageAlt: string
  duration: string
  altitude: string
  price: string
  rating: number
  reviewCount: number
  description: string
  isPopular: boolean
}

export interface TourCardProps {
  tour: TourCardData
  index?: number
}

export function TourCard({ tour, index = 0 }: TourCardProps): JSX.Element {
  const stars = Array.from({ length: 5 }, (_, i) => i < Math.round(tour.rating))

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <a href={`/trekking/${tour.slug}`} className="group block">
        <Card variant="interactive" padding="none" className="overflow-hidden">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={tour.image}
              alt={tour.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-navy-900/10 to-transparent" />

            {tour.isPopular && (
              <div className="absolute top-3 left-3">
                <Badge variant="warning" size="sm">Popular</Badge>
              </div>
            )}

            <div className="absolute bottom-3 left-3">
              <span className="text-2xl font-bold text-white drop-shadow-lg">
                {tour.price}
              </span>
            </div>
          </div>

          <CardContent className="p-4">
            <div className="mb-2 flex flex-wrap items-center gap-3 text-xs text-gray-500">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {tour.duration}
              </span>
              <span className="inline-flex items-center gap-1">
                <Mountain className="h-3.5 w-3.5" aria-hidden="true" />
                {tour.altitude}
              </span>
            </div>

            <h3 className="mb-1 font-poppins text-lg font-bold leading-tight text-gray-900 transition-colors group-hover:text-navy-600">
              {tour.title}
            </h3>

            <p className="mb-3 text-sm leading-relaxed text-gray-500 line-clamp-2">
              {tour.description}
            </p>

            <div className="flex items-center gap-1.5">
              <div className="flex" aria-label={`${tour.rating} out of 5 stars`}>
                {stars.map((filled, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${filled ? 'fill-gold-500 text-gold-500' : 'fill-gray-200 text-gray-200'}`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-xs text-gray-400">
                ({tour.reviewCount})
              </span>
            </div>
          </CardContent>
        </Card>
      </a>
    </motion.div>
  )
}
