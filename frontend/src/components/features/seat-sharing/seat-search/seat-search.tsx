/**
 * Seat Sharing Search Form Component
 * @module Components/Features/SeatSharing/SeatSearch
 * @description Search form for finding available helicopter seat-sharing departures.
 * Includes destination, departure date, passenger count inputs with glass morphism styling,
 * React Hook Form + Zod validation, and quick filter toggles for date range, price range,
 * and departure time.
 */

'use client'

import { useState, useCallback, type JSX } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod/v4'
import { Search, MapPin, Calendar, Users, Filter, X } from 'lucide-react'
import type { Resolver } from 'react-hook-form'
import { cn } from '@/lib/cn'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { ErrorState } from '@/components/ui/error-state'
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/form'

// ─── Constants ────────────────────────────────────────────────────────────────

const POPULAR_DESTINATIONS = [
  'Everest Base Camp',
  'Pokhara',
  'Lukla',
  'Annapurna Base Camp',
  'Langtang Valley',
  'Jomsom',
  'Manaslu',
  'Gosaikunda',
] as const

const DEPARTURE_TIMES = [
  { value: 'morning', label: 'Morning (6AM-12PM)' },
  { value: 'afternoon', label: 'Afternoon (12PM-6PM)' },
  { value: 'evening', label: 'Evening (6PM-9PM)' },
] as const

// ─── Zod Schema ───────────────────────────────────────────────────────────────

export const seatSearchSchema = z.object({
  destination: z
    .string({ message: 'Destination is required' })
    .min(2, { message: 'Please enter a destination' }),
  departureDate: z
    .string({ message: 'Departure date is required' })
    .regex(/^\d{4}-\d{2}-\d{2}$/, { message: 'Please enter a valid date (YYYY-MM-DD)' }),
  passengers: z.coerce
    .number({ message: 'Number of passengers is required' })
    .int()
    .min(1, { message: 'At least 1 passenger' })
    .max(20, { message: 'Maximum 20 passengers' }),
})

interface SeatSearchFormFields {
  destination: string
  departureDate: string
  passengers: number
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface QuickFilters {
  dateRange?: { start: string; end: string }
  minPrice?: number
  maxPrice?: number
  departureTime?: string
}

export interface SeatSearchProps {
  /** Callback on form submission */
  onSubmit?: (data: SeatSearchFormFields & { filters?: QuickFilters }) => Promise<void> | void
  /** Additional class names */
  className?: string
}

export interface SeatSearchSkeletonProps {
  className?: string
}

export interface SeatSearchErrorProps {
  message?: string
  onRetry?: () => void
}

// ─── Sub Component: Quick Filters ──────────────────────────────────────────────

function QuickFilterPanel({
  filters,
  onChange,
}: {
  filters: QuickFilters
  onChange: (filters: QuickFilters) => void
}): JSX.Element {
  const [isOpen, setIsOpen] = useState(false)

  const hasActiveFilters = Object.values(filters).some((v) => v !== undefined)

  const clearFilters = useCallback((): void => {
    onChange({})
  }, [onChange])

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-500',
          isOpen || hasActiveFilters
            ? 'bg-navy-50 text-navy-700'
            : 'bg-white/20 text-white hover:bg-white/30',
        )}
        aria-expanded={isOpen}
        aria-label="Toggle quick filters"
      >
        <Filter className="h-4 w-4" aria-hidden="true" />
        Filters
        {hasActiveFilters && (
          <>
            <span className="h-1.5 w-1.5 rounded-full bg-gold-500" aria-hidden="true" />
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); clearFilters() }}
              className="ml-1 rounded-full p-0.5 hover:bg-navy-100 focus-visible:outline-none"
              aria-label="Clear all filters"
            >
              <X className="h-3 w-3" />
            </button>
          </>
        )}
      </button>

      {isOpen && (
        <div className="rounded-xl border border-white/20 bg-white/90 p-4 backdrop-blur-md shadow-lg">
          <div className="grid gap-4 sm:grid-cols-3">
            {/* Date Range */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-gray-700">Date Range</Label>
              <div className="flex items-center gap-2">
                <input
                  type="date"
                  value={filters.dateRange?.start ?? ''}
                  onChange={(e) =>
                    onChange({
                      ...filters,
                      dateRange: { start: e.target.value, end: filters.dateRange?.end ?? '' },
                    })
                  }
                  className="h-9 w-full rounded-lg border border-gray-300 bg-white px-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-500"
                  aria-label="Start date"
                />
                <span className="text-xs text-gray-400">to</span>
                <input
                  type="date"
                  value={filters.dateRange?.end ?? ''}
                  onChange={(e) =>
                    onChange({
                      ...filters,
                      dateRange: { start: filters.dateRange?.start ?? '', end: e.target.value },
                    })
                  }
                  className="h-9 w-full rounded-lg border border-gray-300 bg-white px-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-500"
                  aria-label="End date"
                />
              </div>
            </div>

            {/* Price Range */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-gray-700">Price Range (NPR)</Label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  placeholder="Min"
                  value={filters.minPrice ?? ''}
                  onChange={(e) =>
                    onChange({ ...filters, minPrice: e.target.value ? Number(e.target.value) : undefined })
                  }
                  className="h-9 w-full rounded-lg border border-gray-300 bg-white px-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-500"
                  aria-label="Minimum price"
                />
                <span className="text-xs text-gray-400">-</span>
                <input
                  type="number"
                  min={0}
                  placeholder="Max"
                  value={filters.maxPrice ?? ''}
                  onChange={(e) =>
                    onChange({ ...filters, maxPrice: e.target.value ? Number(e.target.value) : undefined })
                  }
                  className="h-9 w-full rounded-lg border border-gray-300 bg-white px-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-500"
                  aria-label="Maximum price"
                />
              </div>
            </div>

            {/* Departure Time */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-gray-700">Departure Time</Label>
              <select
                value={filters.departureTime ?? ''}
                onChange={(e) =>
                  onChange({ ...filters, departureTime: e.target.value || undefined })
                }
                className="h-9 w-full rounded-lg border border-gray-300 bg-white px-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-500"
                aria-label="Filter by departure time"
              >
                <option value="">Any time</option>
                {DEPARTURE_TIMES.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

/**
 * Seat sharing search form with glass morphism styling, destination autocomplete,
 * date picker, passenger count, quick filter panel, and Zod validation via react-hook-form.
 * Background glass effect with backdrop blur.
 *
 * @example
 * <SeatSearch onSubmit={handleSearch} />
 */
export function SeatSearch({
  onSubmit,
  className,
}: SeatSearchProps): JSX.Element {
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [filters, setFilters] = useState<QuickFilters>({})

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SeatSearchFormFields>({
    resolver: zodResolver(seatSearchSchema) as Resolver<SeatSearchFormFields>,
    defaultValues: {
      passengers: 1,
    },
  })

  const handleFormSubmit = useCallback(
    async (data: SeatSearchFormFields): Promise<void> => {
      setSubmitError(null)
      setSubmitting(true)
      try {
        const hasActiveFilters = Object.values(filters).some((v) => v !== undefined)
        await onSubmit?.({ ...data, filters: hasActiveFilters ? filters : undefined })
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : 'Search failed. Please try again.'
        setSubmitError(message)
      } finally {
        setSubmitting(false)
      }
    },
    [onSubmit, filters],
  )

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-lg shadow-xl sm:p-8',
        className,
      )}
    >
      {/* Glass background decoration */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-navy-400/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-cyan-400/20 blur-3xl" aria-hidden="true" />

      <div className="relative z-10">
        <h2 className="mb-1 text-2xl font-bold text-white">
          Find Shared Seats
        </h2>
        <p className="mb-6 text-sm text-white/80">
          Search for available group helicopter departures and join existing bookings.
        </p>

        <form
          onSubmit={handleSubmit(handleFormSubmit)}
          noValidate
          className="space-y-5"
        >
          {/* Main Search Fields */}
          <div className="grid gap-4 sm:grid-cols-3">
            <FormField name="destination" error={errors.destination?.message}>
              <FormItem>
                <FormLabel className="text-white/90" required>Destination</FormLabel>
                <FormControl>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden="true" />
                    <input
                      list="destinations"
                      className="flex h-11 w-full rounded-xl border border-white/20 bg-white/90 pl-10 pr-3 text-sm text-gray-900 placeholder:text-gray-400 backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-500"
                      placeholder="Where to?"
                      aria-label="Destination"
                      {...register('destination')}
                    />
                    <datalist id="destinations">
                      {POPULAR_DESTINATIONS.map((d) => (
                        <option key={d} value={d} />
                      ))}
                    </datalist>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            </FormField>

            <FormField name="departureDate" error={errors.departureDate?.message}>
              <FormItem>
                <FormLabel className="text-white/90" required>Departure Date</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden="true" />
                    <input
                      type="date"
                      className="flex h-11 w-full rounded-xl border border-white/20 bg-white/90 pl-10 pr-3 text-sm text-gray-900 backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-500"
                      aria-label="Departure date"
                      {...register('departureDate')}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            </FormField>

            <FormField name="passengers" error={errors.passengers?.message}>
              <FormItem>
                <FormLabel className="text-white/90" required>Passengers</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden="true" />
                    <input
                      type="number"
                      min={1}
                      max={20}
                      className="flex h-11 w-full rounded-xl border border-white/20 bg-white/90 pl-10 pr-3 text-sm text-gray-900 backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-500"
                      aria-label="Number of passengers"
                      {...register('passengers', { valueAsNumber: true })}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            </FormField>
          </div>

          {/* Quick Filters */}
          <QuickFilterPanel filters={filters} onChange={setFilters} />

          {/* Error Message */}
          {submitError && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">
              {submitError}
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            variant="primary"
            size="xl"
            className="w-full"
            loading={submitting}
            disabled={submitting}
            aria-label="Search available seats"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
            {submitting ? 'Searching...' : 'Search Available Seats'}
          </Button>
        </form>
      </div>
    </div>
  )
}

SeatSearch.displayName = 'SeatSearch'

// ─── Skeleton ─────────────────────────────────────────────────────────────────

/**
 * Skeleton loader for SeatSearch form.
 *
 * @example
 * <SeatSearchSkeleton />
 */
export function SeatSearchSkeleton({ className }: SeatSearchSkeletonProps): JSX.Element {
  return (
    <div className={cn('flex items-center justify-center py-12', className)} aria-hidden="true">
      <span className="text-sm font-medium text-gray-500">Loading...</span>
    </div>
  )
}

SeatSearchSkeleton.displayName = 'SeatSearchSkeleton'

// ─── Error State ──────────────────────────────────────────────────────────────

/**
 * Error state for SeatSearch when form fails to render.
 *
 * @example
 * <SeatSearchError message="Search unavailable" onRetry={() => refetch()} />
 */
export function SeatSearchError({
  message,
  onRetry,
}: SeatSearchErrorProps): JSX.Element {
  return (
    <div className="rounded-2xl border border-red-200 bg-white p-8 backdrop-blur-lg">
      <ErrorState
        message={message ?? 'Search unavailable. Please try again.'}
        retry={onRetry ? { label: 'Retry', onClick: onRetry } : undefined}
      />
    </div>
  )
}

SeatSearchError.displayName = 'SeatSearchError'
