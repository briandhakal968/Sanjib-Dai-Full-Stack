'use client'

import { type JSX, type ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Clock, MapPin } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ErrorState } from '@/components/ui/error-state'
import type { Trek, TrekListResponse } from '@/types/trek'
import { formatPrice } from '@/lib/formatters'
import { resolveMediaUrl } from '@/lib/utils'
import { placeholderImages } from '@/config/demo-images'
import { Routes } from '@/constants/routes'

export interface TourCardProps {
  tour: Trek
  onViewDetails?: (tourId: string) => void
  onBookNow?: (tourId: string) => void
  /** Optional custom detail URL; defaults to `/trekking/[slug]` */
  detailHref?: string
  /** Tailwind aspect class for the image (e.g. `aspect-square`, `aspect-[16/10]`) */
  imageAspect?: string
  /** Optional content overlaid on the image (e.g. price in bottom-left) */
  imageOverlay?: ReactNode
  className?: string
}

export interface TourCardSkeletonProps {
  className?: string
}

export interface TourCardErrorProps {
  message?: string
  onRetry?: () => void
}

export interface TourCardListProps {
  tours: Trek[]
  loading?: boolean
  error?: string | null
  onViewDetails?: (tourId: string) => void
  onBookNow?: (tourId: string) => void
  onRetry?: () => void
  className?: string
}

export function TourCard({
  tour,
  onViewDetails,
  onBookNow,
  detailHref: customHref,
  imageAspect = 'aspect-[4/3.5]',
  imageOverlay,
  className,
}: TourCardProps): JSX.Element {
  const detailHref = customHref ?? Routes.TREKKING_DETAIL(tour.slug)

  return (
    <Card
      padding="none"
      className={cn(
        'group flex flex-col overflow-hidden rounded-2xl border-0 bg-white shadow-none',
        className,
      )}
      role="article"
      aria-label={`${tour.title} - ${formatPrice(tour.price)}`}
    >
      <Link
        href={detailHref}
        className={cn('relative block overflow-hidden rounded-[10px]', imageAspect)}
        aria-label={`View details for ${tour.title}`}
      >
        <Image
          src={resolveMediaUrl(tour.gallery[0]?.url) || placeholderImages.tour}
          alt={tour.gallery[0]?.alt ?? tour.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          priority={false}
        />
        {tour.isPopular && (
          <div className="absolute left-3 top-3">
            <Badge variant="warning" size="sm">Popular</Badge>
          </div>
        )}
        {tour.discountPercent != null && tour.discountPercent > 0 && (
          <div className="absolute right-3 top-3">
            <Badge variant="danger" size="sm">{tour.discountPercent}% OFF</Badge>
          </div>
        )}
        {imageOverlay}
      </Link>

      <CardContent className="flex flex-1 flex-col gap-3 pt-4">
        <h3 className="font-poppins text-base font-extrabold leading-snug text-gray-900 line-clamp-2 sm:text-lg">
          {tour.title}
        </h3>

        <div className="mt-auto flex items-center gap-3 text-sm font-semibold text-gray-900">
          {tour.region && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3 text-yellow" aria-hidden="true" />
              {tour.region}
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3 text-yellow" aria-hidden="true" />
            {tour.duration.value} {tour.duration.unit}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

TourCard.displayName = 'TourCard'

// ─── Skeleton ─────────────────────────────────────────────────────────────────

/**
 * Skeleton loader for TourCard while data is being fetched.
 *
 * @example
 * <TourCardSkeleton />
 */
export function TourCardSkeleton({ className }: TourCardSkeletonProps): JSX.Element {
  return (
    <div className={cn('flex items-center justify-center py-12', className)} aria-hidden="true">
      <span className="text-sm font-medium text-gray-500">Loading...</span>
    </div>
  )
}

TourCardSkeleton.displayName = 'TourCardSkeleton'

// ─── Error State ──────────────────────────────────────────────────────────────

/**
 * Error state for TourCard when tour data fails to load.
 *
 * @example
 * <TourCardError message="Failed to load tour" onRetry={() => refetch()} />
 */
export function TourCardError({ message, onRetry }: TourCardErrorProps): JSX.Element {
  return (
    <Card variant="default" padding="lg">
      <ErrorState
        message={message ?? 'Failed to load tour details'}
        retry={onRetry ? { label: 'Retry', onClick: onRetry } : undefined}
      />
    </Card>
  )
}

TourCardError.displayName = 'TourCardError'

// ─── List Component ───────────────────────────────────────────────────────────

/**
 * Renders a responsive grid of TourCard components with built-in loading and error states.
 * Handles the full TrekListResponse shape.
 *
 * @example
 * <TourCardList tours={response.tours} loading={isLoading} error={error?.message} />
 */
export function TourCardList({
  tours,
  loading = false,
  error = null,
  onViewDetails,
  onBookNow,
  onRetry,
  className,
}: TourCardListProps): JSX.Element {
  if (loading) {
    return (
      <div
        className={cn(
          'grid grid-cols-1 gap-8 sm:grid-cols-2',
          className,
        )}
        role="status"
        aria-label="Loading tours"
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <TourCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className={cn('flex justify-center py-12', className)}>
        <TourCardError message={error} onRetry={onRetry} />
      </div>
    )
  }

  if (tours.length === 0) {
    return (
      <div
        className={cn('flex flex-col items-center justify-center py-16 text-center', className)}
        role="status"
      >
        <MapPin className="mb-3 h-12 w-12 text-gray-300" aria-hidden="true" />
        <h3 className="text-base font-semibold text-gray-900">No tours found</h3>
        <p className="font-medium mt-1 text-sm text-gray-500">
          Try adjusting your search or filter criteria.
        </p>
      </div>
    )
  }

  return (
    <div
        className={cn(
          'grid grid-cols-1 gap-8 sm:grid-cols-2',
          className,
        )}
        role="list"
        aria-label="Trekking tours"
      >
      {tours.map((tour) => (
        <div key={tour.id} role="listitem">
          <TourCard
            tour={tour}
            onViewDetails={onViewDetails}
            onBookNow={onBookNow}
          />
        </div>
      ))}
    </div>
  )
}

TourCardList.displayName = 'TourCardList'
