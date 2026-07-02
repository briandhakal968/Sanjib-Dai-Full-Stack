/**
 * Seat Sharing Card Component
 * @module Components/Features/SeatSharing/SeatCard
 * @description Individual seat-sharing card displaying destination with image, date/time,
 * seat availability with progress bar, price per seat, "Join Group" CTA, and
 * departure countdown timer for imminent departures.
 */

'use client'

import { useState, useEffect, useMemo, type JSX } from 'react'
import Image from 'next/image'
import { MapPin, Calendar, Clock, Users, Timer, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ErrorState } from '@/components/ui/error-state'
import { formatPrice, formatDate, formatTime } from '@/lib/utils'
import { placeholderImages } from '@/config/demo-images'
import type { GroupDeparture } from '@/components/features/seat-sharing/seat-results/seat-results'

// ─── Props ────────────────────────────────────────────────────────────────────

export interface SeatCardProps {
  /** Group departure data */
  departure: GroupDeparture
  /** Callback when "Join Group" is clicked */
  onJoinGroup?: (departureId: string) => void
  /** Additional class names */
  className?: string
}

export interface SeatCardSkeletonProps {
  /** Additional class names */
  className?: string
}

export interface SeatCardErrorProps {
  /** Error message */
  message?: string
  /** Retry callback */
  onRetry?: () => void
}

// ─── Sub Component: Countdown Timer ────────────────────────────────────────────

function CountdownTimer({ targetDate, targetTime }: { targetDate: string; targetTime: string }): JSX.Element | null {
  const [timeLeft, setTimeLeft] = useState<string | null>(null)
  const [expired, setExpired] = useState(false)

  const initial = useMemo(() => {
    const target = new Date(`${targetDate}T${targetTime}:00`)
    const now = Date.now()
    const diffMs = target.getTime() - now
    const diffHours = diffMs / (1000 * 60 * 60)
    return { target, diffMs, diffHours }
  }, [targetDate, targetTime])

  useEffect(() => {
    const { target, diffMs, diffHours } = initial

    if (diffMs <= 0) {
      setExpired(true)
      return
    }

    if (diffHours > 48) {
      return
    }

    const update = (): void => {
      const remaining = target.getTime() - Date.now()
      if (remaining <= 0) {
        setExpired(true)
        setTimeLeft(null)
        return
      }

      const hrs = Math.floor(remaining / (1000 * 60 * 60))
      const mins = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60))
      setTimeLeft(`${hrs}h ${mins}m`)
    }

    update()
    const interval = setInterval(update, 60000)
    return () => clearInterval(interval)
  }, [initial])

  if (expired) {
    return (
      <span className="inline-flex items-center gap-1 text-xs text-red-500 font-medium">
        <Timer className="h-3 w-3" aria-hidden="true" />
        Departed
      </span>
    )
  }

  if (!timeLeft) return null

  return (
    <span className="inline-flex items-center gap-1 text-xs text-blue-600 font-medium">
      <Timer className="h-3 w-3" aria-hidden="true" />
      Departs in {timeLeft}
    </span>
  )
}

// ─── Sub Component: Seat Progress Bar ─────────────────────────────────────────

function SeatProgressBar({
  available,
  total,
}: {
  available: number
  total: number
}): JSX.Element {
  const percent = total > 0 ? (available / total) * 100 : 0
  const filled = total - available

  return (
    <div className="space-y-1">
      <div
        className="h-2 w-full rounded-full bg-gray-100"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${filled} of ${total} seats filled`}
      >
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500',
            percent <= 25 ? 'bg-red-500' : percent <= 50 ? 'bg-blue-500' : 'bg-green-500',
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
      <div className="flex justify-between text-xs text-gray-500">
        <span>{filled} filled</span>
        <span>{available} left</span>
      </div>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

/**
 * Individual seat-sharing card with destination image, date/time, availability
 * progress bar, pricing, countdown timer, and "Join Group" action button.
 * Responsive layout with hover elevation effect.
 *
 * @example
 * <SeatCard departure={departure} onJoinGroup={(id) => openBookingModal(id)} />
 */
export function SeatCard({
  departure,
  onJoinGroup,
  className,
}: SeatCardProps): JSX.Element {
  const isBookable = departure.status !== 'fully_booked'

  const handleJoin = (): void => {
    onJoinGroup?.(departure.id)
  }

  return (
    <Card
      variant="interactive"
      padding="none"
      className={cn('group overflow-hidden', className)}
      role="article"
      aria-label={`${departure.destination} - ${departure.availableSeats} seats available`}
    >
      {/* Image Section */}
      <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
        <Image
          src={departure.destinationImage ?? placeholderImages.destination}
          alt={departure.destination}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority={false}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Status Badge */}
        <div className="absolute left-3 top-3">
          {departure.status === 'available' && (
            <Badge variant="success" size="sm">
              <Users className="mr-1 h-3 w-3" aria-hidden="true" />
              {departure.availableSeats} seats left
            </Badge>
          )}
          {departure.status === 'limited' && (
            <Badge variant="warning" size="sm">
              <Users className="mr-1 h-3 w-3" aria-hidden="true" />
              Only {departure.availableSeats} left
            </Badge>
          )}
          {departure.status === 'fully_booked' && (
            <Badge variant="danger" size="sm">
              Fully Booked
            </Badge>
          )}
        </div>

        {/* Price Overlay */}
        <div className="absolute bottom-3 left-3">
          <p className="text-lg font-bold text-white drop-shadow-sm">
            {formatPrice(departure.pricePerSeat.amount, departure.pricePerSeat.currency)}
          </p>
          <p className="font-medium text-xs text-white/80">per seat</p>
        </div>

        {/* Countdown */}
        <div className="absolute bottom-3 right-3">
          <CountdownTimer targetDate={departure.date} targetTime={departure.departureTime} />
        </div>
      </div>

      {/* Content Section */}
      <CardContent className="p-4">
        {/* Destination */}
        <div className="mb-2 flex items-start gap-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" aria-hidden="true" />
          <h3 className="text-base font-semibold text-gray-900">
            {departure.destination}
          </h3>
        </div>

        {/* Date & Time */}
        <div className="mb-3 flex flex-wrap items-center gap-3 text-sm text-gray-500">
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {formatDate(departure.date, 'short')}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {formatTime(departure.departureTime)}
          </span>
        </div>

        {/* Seat Progress Bar */}
        <div className="mb-4">
          <SeatProgressBar
            available={departure.availableSeats}
            total={departure.totalSeats}
          />
        </div>

        {/* Operator */}
        <p className="font-medium mb-4 text-xs text-gray-400">
          Operated by {departure.operator}
        </p>

        {/* Action */}
        <Button
          variant={isBookable ? 'primary' : 'outline'}
          size="lg"
          className="w-full"
          onClick={handleJoin}
          disabled={!isBookable}
          aria-label={`Join group departure to ${departure.destination}`}
        >
          {isBookable ? (
            <>
              Join Group
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          ) : (
            'Fully Booked'
          )}
        </Button>
      </CardContent>
    </Card>
  )
}

SeatCard.displayName = 'SeatCard'

// ─── Skeleton ─────────────────────────────────────────────────────────────────

/**
 * Skeleton loader for SeatCard while data is being fetched.
 *
 * @example
 * <SeatCardSkeleton />
 */
export function SeatCardSkeleton({ className }: SeatCardSkeletonProps): JSX.Element {
  return (
    <div className={cn('flex items-center justify-center py-12', className)} aria-hidden="true">
      <span className="text-sm font-medium text-gray-500">Loading...</span>
    </div>
  )
}

SeatCardSkeleton.displayName = 'SeatCardSkeleton'

// ─── Error State ──────────────────────────────────────────────────────────────

/**
 * Error state for SeatCard when departure data fails to load.
 *
 * @example
 * <SeatCardError message="Could not load departure" onRetry={() => refetch()} />
 */
export function SeatCardError({
  message,
  onRetry,
}: SeatCardErrorProps): JSX.Element {
  return (
    <Card variant="default" padding="lg">
      <ErrorState
        message={message ?? 'Failed to load departure details'}
        retry={onRetry ? { label: 'Retry', onClick: onRetry } : undefined}
      />
    </Card>
  )
}

SeatCardError.displayName = 'SeatCardError'
