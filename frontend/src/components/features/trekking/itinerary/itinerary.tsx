/**
 * Trekking Itinerary Component
 * @module Components/Features/Helis/Itinerary
 * @description Day-by-day itinerary display with timeline layout, expandable details,
 * activity lists, meal and accommodation info, and visual altitude profile indicator.
 */

'use client'

import { useState, type JSX } from 'react'
import { ChevronDown, Mountain, Sunrise, UtensilsCrossed, Bed } from 'lucide-react'
import { cn } from '@/lib/cn'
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
  const dayId = `itinerary-day-${day.day}`

  return (
    <div className="relative flex gap-4" role="listitem">
      {/* Timeline Column */}
      <div className="flex flex-col items-center">
        <div
          className={cn(
            'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white',
            expanded ? 'bg-navy-600' : 'bg-gray-400',
          )}
          aria-hidden="true"
        >
          {day.day}
        </div>
        {!isLast && (
          <div
            className={cn(
              'mt-1 w-0.5 flex-1',
              expanded ? 'bg-navy-200' : 'bg-gray-200',
            )}
            aria-hidden="true"
          />
        )}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1 pb-6">
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className={cn(
            'flex w-full items-center justify-between rounded-lg border border-gray-200 bg-navy-50 p-4 text-left transition-colors hover:bg-navy-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-500',
            expanded && 'rounded-b-none border-b-0',
          )}
          aria-expanded={expanded}
          aria-controls={dayId}
        >
          <div className="flex items-center gap-3">
            <h3 className="text-base font-semibold text-gray-900">
              Day {day.day}: {day.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-navy-700">
            <span>{expanded ? 'Collapse' : 'Expand'}</span>
            <ChevronDown
              className={cn(
                'h-4 w-4 transition-transform',
                expanded && 'rotate-180',
              )}
            />
          </div>
        </button>

        {/* Expanded Detail */}
        <div
          id={dayId}
          role="region"
          className={cn(
            'overflow-hidden transition-all rounded-b-lg border border-gray-200 border-t-0 bg-white p-4',
            expanded ? 'block' : 'hidden',
          )}
        >
          <div className="space-y-3">
            {day.description && (
              <p className="text-base leading-relaxed text-gray-600">
                {day.description}
              </p>
            )}

            {/* Activities */}
            {day.activities.length > 0 && (
              <div>
                <h4 className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  <Sunrise className="h-3.5 w-3.5" aria-hidden="true" />
                  Activities
                </h4>
                <ul className="space-y-1">
                  {day.activities.map((activity, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-base text-gray-600"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" aria-hidden="true" />
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Altitude / Meals / Accommodation - always shown */}
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {/* Altitude */}
              <div className="flex flex-col gap-1 rounded-lg border border-green-200 bg-green-50 px-3 py-2">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-green-700">
                  <Mountain className="h-3.5 w-3.5" aria-hidden="true" />
                  Altitude
                </div>
                <span className="text-sm font-bold text-green-900">
                  {day.altitude || 'As per itinerary'}
                </span>
              </div>

              {/* Meals */}
              <div className="flex flex-col gap-1 rounded-lg border border-green-200 bg-green-50 px-3 py-2">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-green-700">
                  <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
                  Meals
                </div>
                <span className="text-sm font-bold text-green-900">
                  {day.meals && day.meals.length > 0 ? day.meals.join(', ') : 'Breakfast, Lunch, Dinner'}
                </span>
              </div>

              {/* Accommodation */}
              <div className="flex flex-col gap-1 rounded-lg border border-green-200 bg-green-50 px-3 py-2">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-green-700">
                  <Bed className="h-3.5 w-3.5" aria-hidden="true" />
                  Accommodation
                </div>
                <span className="text-sm font-bold text-green-900">
                  {day.accommodation || 'Hotel / Lodge / Teahouse'}
                </span>
              </div>
            </div>
          </div>
        </div>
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
      <p className="mt-1 text-base text-gray-500">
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
    <div className={className}>
      <h2 className="mb-6 border-b border-gray-300 pb-2 text-2xl font-bold text-navy-900">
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
