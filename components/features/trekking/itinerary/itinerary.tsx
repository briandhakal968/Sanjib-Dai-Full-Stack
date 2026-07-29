/**
 * Trekking Itinerary Component
 * @module Components/Features/Helis/Itinerary
 * @description Day-by-day itinerary display with timeline layout, expandable details,
 * activity lists, meal and accommodation info, and visual altitude profile indicator.
 */

'use client'

import { useState, type JSX } from 'react'
import Image from 'next/image'
import { Mountain, Sunrise, UtensilsCrossed, Bed } from 'lucide-react'
import { cn } from '@/lib/cn'
import { resolveMediaUrl } from '@/lib/utils'
import { Card } from '@/components/ui/card'
import { ErrorState } from '@/components/ui/error-state'
import type { ItineraryDay } from '@/types/trek'

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ItineraryProps {
  /** Array of itinerary days */
  days: ItineraryDay[]
  /** Additional class names */
  className?: string
}

export interface ItinerarySkeletonProps {
  /** Number of skeleton days to render */
  days?: number
  /** Additional class names */
  className?: string
}

export interface ItineraryErrorProps {
  /** Error message */
  message?: string
  /** Retry callback */
  onRetry?: () => void
}

// ─── Sub Component: Day Card ──────────────────────────────────────────────────

function DayCard({
  day,
  index,
  isLast,
}: {
  day: ItineraryDay
  index: number
  isLast: boolean
}): JSX.Element {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="relative flex gap-3" role="listitem">
      {/* Timeline Column */}
      <div className="flex flex-col items-center">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-yellow text-sm font-bold text-white"
          aria-hidden="true"
        >
          {day.day}
        </div>
        {!isLast && (
          <div
            className={cn(
              'mt-1 w-0.5 flex-1',
              expanded ? 'bg-yellow/40' : 'bg-yellow/20',
            )}
            aria-hidden="true"
          />
        )}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1 pb-6">
        <h3
          className="cursor-pointer pt-3 text-base font-semibold text-gray-900 sm:text-[17px]"
          onClick={() => setExpanded(!expanded)}
        >
          Day {day.day}: {day.title}
        </h3>

        {expanded && (
          <div className="mt-2 space-y-2">
            {day.image && resolveMediaUrl(day.image) ? (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-xl border border-gray-200 sm:w-2/5">
                  <img
                    src={resolveMediaUrl(day.image)}
                    alt={day.title || `Day ${day.day}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="sm:w-3/5">
                  {day.description && (
                    <div
                      className="[&_p]:font-medium [&_p]:text-sm [&_p]:sm:text-base [&_p]:leading-relaxed [&_p]:text-gray-800 [&_p]:mb-2 last:[&_p]:mb-0"
                      dangerouslySetInnerHTML={{ __html: day.description }}
                    />
                  )}
                </div>
              </div>
            ) : (
              day.description && (
                <div
                  className="[&_p]:font-medium [&_p]:text-sm [&_p]:sm:text-base [&_p]:leading-relaxed [&_p]:text-gray-800 [&_p]:mb-2 last:[&_p]:mb-0"
                  dangerouslySetInnerHTML={{ __html: day.description }}
                />
              )
            )}

            {/* Activities */}
            {(day.activities ?? []).length > 0 && (
              <div>
                <h4 className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gray-700">
                  <Sunrise className="h-3.5 w-3.5" aria-hidden="true" />
                  Activities
                </h4>
                <ul className="space-y-0.5">
                  {(day.activities ?? []).map((activity, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-sm text-gray-800 sm:text-base"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-yellow" aria-hidden="true" />
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Sleeping Altitude / Meal / Accommodation / Trail Time */}
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {/* Sleeping Altitude */}
              <div className="flex flex-col gap-1 rounded-lg bg-[#d9991a]/10 px-2 py-1.5">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-gray-900">
                  <Mountain className="h-3 w-3" aria-hidden="true" />
                  Sleeping Altitude
                </div>
                <span className="text-sm font-bold text-gray-900">
                  {day.sleepingAltitude || 'As per itinerary'}
                </span>
              </div>

              {/* Meal */}
              <div className="flex flex-col gap-1 rounded-lg bg-[#d9991a]/10 px-2 py-1.5">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-gray-900">
                  <UtensilsCrossed className="h-3 w-3" aria-hidden="true" />
                  Meal
                </div>
                <span className="text-sm font-bold text-gray-900">
                  {day.meal || 'Breakfast, Lunch, Dinner'}
                </span>
              </div>

              {/* Accommodation */}
              <div className="flex flex-col gap-1 rounded-lg bg-[#d9991a]/10 px-2 py-1.5">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-gray-900">
                  <Bed className="h-3 w-3" aria-hidden="true" />
                  Accommodation
                </div>
                <span className="text-sm font-bold text-gray-900">
                  {day.accommodation || 'Hotel / Lodge / Teahouse'}
                </span>
              </div>

              {/* Trail Time */}
              <div className="flex flex-col gap-1 rounded-lg bg-[#d9991a]/10 px-2 py-1.5">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-gray-900">
                  <Sunrise className="h-3 w-3" aria-hidden="true" />
                  Trail Time
                </div>
                <span className="text-sm font-bold text-gray-900">
                  {day.trailTime || 'As per itinerary'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyState(): JSX.Element {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <Sunrise className="mb-3 h-12 w-12 text-gray-300" aria-hidden="true" />
      <h3 className="text-base font-semibold text-gray-900">No itinerary available</h3>
      <p className="font-medium mt-1 text-base text-gray-500">
        The itinerary details for this tour have not been published yet.
      </p>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

/**
 * Day-by-day itinerary display with timeline connector, expandable day details,
 * altitude badges, activity lists, meals, and accommodation info.
 *
 * @example
 * <Itinerary days={tour.itinerary} />
 */
export function Itinerary({ days, className }: ItineraryProps): JSX.Element {
  if (days.length === 0) {
    return <EmptyState />
  }

  return (
    <div className={cn(className)}>
      <h2 className="mb-6 text-xl font-bold text-navy md:text-2xl">
        Itinerary ({days.length} {days.length === 1 ? 'day' : 'days'})
      </h2>

      <div role="list" aria-label="Tour itinerary">
        {days.map((day, idx) => (
          <DayCard
            key={day.day}
            day={day}
            index={idx}
            isLast={idx === days.length - 1}
          />
        ))}
      </div>
    </div>
  )
}

Itinerary.displayName = 'Itinerary'

// ─── Skeleton ─────────────────────────────────────────────────────────────────

/**
 * Skeleton loader for Itinerary while data is being fetched.
 *
 * @example
 * <ItinerarySkeleton days={5} />
 */
export function ItinerarySkeleton({
  className,
}: ItinerarySkeletonProps): JSX.Element {
  return (
    <div className={cn('flex items-center justify-center py-12', className)} aria-hidden="true">
      <span className="text-sm font-medium text-gray-500">Loading...</span>
    </div>
  )
}

ItinerarySkeleton.displayName = 'ItinerarySkeleton'

// ─── Error State ──────────────────────────────────────────────────────────────

/**
 * Error state for Itinerary component.
 *
 * @example
 * <ItineraryError message="Failed to load itinerary" onRetry={() => refetch()} />
 */
export function ItineraryError({
  message,
  onRetry,
}: ItineraryErrorProps): JSX.Element {
  return (
    <Card variant="default" padding="lg">
      <ErrorState
        message={message ?? 'Failed to load itinerary'}
        retry={onRetry ? { label: 'Retry', onClick: onRetry } : undefined}
      />
    </Card>
  )
}

ItineraryError.displayName = 'ItineraryError'
