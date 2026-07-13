/**
 * Seat Sharing Search Results Component
 * @module Components/Features/SeatSharing/SeatResults
 * @description Search results for available helicopter seat-sharing departures. Displays
 * a list of group departures with destination, date, time, available seats, pricing,
 * operator info, status badges, sort/filter controls, loading skeleton, and pagination.
 */

'use client'

import { useState, useMemo, type JSX } from 'react'
import {
  MapPin,
  Calendar,
  Clock,
  Users,
  ArrowUpDown,
  SearchX,
  Building2,
} from 'lucide-react'
import { cn } from '@/lib/cn'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { EmptyState } from '@/components/ui/empty-state'
import { ErrorState } from '@/components/ui/error-state'
import { Pagination } from '@/components/ui/pagination'
import { formatPrice, formatDate, formatTime } from '@/lib/utils'
import type { Price, Duration } from '@/types/common'

// ─── Types ────────────────────────────────────────────────────────────────────

export interface GroupDeparture {
  /** Unique departure identifier */
  id: string
  /** Destination name */
  destination: string
  /** Destination image URL */
  destinationImage?: string
  /** ISO 8601 departure date */
  date: string
  /** Departure time in HH:mm format */
  departureTime: string
  /** Total seats available on this departure */
  totalSeats: number
  /** Number of seats still available for booking */
  availableSeats: number
  /** Price per seat */
  pricePerSeat: Price
  /** Total price for the group booking */
  totalPrice: Price
  /** Operator/company name */
  operator: string
  /** Flight duration */
  duration: Duration
  /** Departure status */
  status: 'available' | 'limited' | 'fully_booked'
}

export type SeatSortField = 'price' | 'date' | 'availableSeats' | 'departureTime'

export interface SeatResultsProps {
  /** Array of group departures */
  departures: GroupDeparture[]
  /** Loading state */
  loading?: boolean
  /** Error message */
  error?: string | null
  /** Callback when "Join Group" is clicked */
  onJoinGroup?: (departureId: string) => void
  /** Retry callback */
  onRetry?: () => void
  /** Additional class names */
  className?: string
  /** Current page */
  currentPage?: number
  /** Total pages */
  totalPages?: number
  /** Total items */
  totalItems?: number
  /** Page change callback */
  onPageChange?: (page: number) => void
}

export interface SeatResultsSkeletonProps {
  /** Number of skeleton items */
  count?: number
  className?: string
}

// ─── Constants ────────────────────────────────────────────────────────────────

const SORT_OPTIONS: { value: SeatSortField; label: string }[] = [
  { value: 'price', label: 'Price' },
  { value: 'date', label: 'Date' },
  { value: 'availableSeats', label: 'Availability' },
  { value: 'departureTime', label: 'Departure Time' },
]

// ─── Status helpers ───────────────────────────────────────────────────────────

function getStatusBadge(status: GroupDeparture['status']): {
  label: string
  variant: 'success' | 'warning' | 'danger' | 'default'
} {
  switch (status) {
    case 'available':
      return { label: 'Available', variant: 'success' }
    case 'limited':
      return { label: 'Limited Seats', variant: 'warning' }
    case 'fully_booked':
      return { label: 'Fully Booked', variant: 'danger' }
  }
}

function getAvailabilityPercent(available: number, total: number): number {
  if (total === 0) return 0
  return (available / total) * 100
}

// ─── Sub Component: Sort Controls ──────────────────────────────────────────────

function SortSelect({
  sortField,
  sortAsc,
  onChange,
}: {
  sortField: SeatSortField
  sortAsc: boolean
  onChange: (field: SeatSortField) => void
}): JSX.Element {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-500">Sort:</span>
      <div className="flex flex-wrap gap-1.5">
        {SORT_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={cn(
              'inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text',
              sortField === opt.value
                ? 'bg-white text-text'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100',
            )}
            aria-pressed={sortField === opt.value}
            aria-label={`Sort by ${opt.label}`}
          >
            {opt.label}
            {sortField === opt.value && (
              <ArrowUpDown
                className={cn('h-3 w-3 transition-transform', !sortAsc && 'rotate-180')}
                aria-hidden="true"
              />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

// ─── Sub Component: Departure Row ──────────────────────────────────────────────

function DepartureRow({
  departure,
  onJoinGroup,
}: {
  departure: GroupDeparture
  onJoinGroup?: (id: string) => void
}): JSX.Element {
  const statusBadge = getStatusBadge(departure.status)
  const fillPercent = getAvailabilityPercent(departure.availableSeats, departure.totalSeats)
  const isBookable = departure.status !== 'fully_booked'

  const handleJoin = (): void => {
    onJoinGroup?.(departure.id)
  }

  return (
    <Card
      variant="interactive"
      padding="md"
      className="flex flex-col gap-4 sm:flex-row sm:items-center"
      role="listitem"
      aria-label={`${departure.destination} - ${departure.availableSeats} seats available`}
    >
      {/* Destination & Date */}
      <div className="flex flex-1 flex-col gap-1 sm:min-w-0">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 shrink-0 text-blue-500" aria-hidden="true" />
          <h3 className="text-base font-semibold text-gray-900 truncate">
            {departure.destination}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {formatDate(departure.date, 'short')}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {formatTime(departure.departureTime)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
            {departure.operator}
          </span>
        </div>
      </div>

      {/* Seat Availability & Pricing */}
      <div className="flex flex-wrap items-center gap-4 sm:shrink-0">
        {/* Availability Badge & Bar */}
        <div className="flex flex-col items-end gap-1.5">
          <Badge variant={statusBadge.variant} size="sm">
            <Users className="mr-1 h-3 w-3" aria-hidden="true" />
            {departure.availableSeats} {departure.availableSeats === 1 ? 'seat' : 'seats'}
          </Badge>
          <Badge variant={statusBadge.variant} size="sm">
            {statusBadge.label}
          </Badge>
        </div>

        {/* Progress Bar */}
        <div className="hidden sm:block w-24">
          <div className="h-2 w-full rounded-full bg-gray-100" role="progressbar" aria-valuenow={fillPercent} aria-valuemin={0} aria-valuemax={100} aria-label={`${Math.round(fillPercent)}% seats filled`}>
            <div
              className={cn(
                'h-full rounded-full transition-all',
                fillPercent > 50 ? 'bg-blue-500' : fillPercent > 25 ? 'bg-sky-400' : 'bg-green-500',
              )}
              style={{ width: `${100 - fillPercent}%` }}
            />
          </div>
          <p className="font-medium mt-0.5 text-xs text-gray-400 text-right">
            {departure.totalSeats - departure.availableSeats}/{departure.totalSeats} filled
          </p>
        </div>

        {/* Pricing */}
        <div className="text-right">
          <p className="text-lg font-bold text-gray-900">
            {formatPrice(departure.pricePerSeat.amount, departure.pricePerSeat.currency)}
          </p>
          <p className="font-medium text-xs text-gray-500">per seat</p>
        </div>

        {/* CTA */}
        <Button
          variant={isBookable ? 'primary' : 'outline'}
          size="sm"
          onClick={handleJoin}
          disabled={!isBookable}
          aria-label={`Join group to ${departure.destination}`}
        >
          {isBookable ? 'Join Group' : 'Full'}
        </Button>
      </div>
    </Card>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

/**
 * Seat sharing search results with sortable list of group departures, status badges,
 * seat-fill progress indicators, pricing, operator info, pagination, loading skeleton,
 * and empty state.
 *
 * @example
 * <SeatResults
 *   departures={departures}
 *   loading={isLoading}
 *   onJoinGroup={(id) => openBooking(id)}
 * />
 */
export function SeatResults({
  departures,
  loading = false,
  error = null,
  onJoinGroup,
  onRetry,
  className,
  currentPage = 1,
  totalPages = 1,
  totalItems,
  onPageChange,
}: SeatResultsProps): JSX.Element {
  const [sortField, setSortField] = useState<SeatSortField>('date')
  const [sortAsc, setSortAsc] = useState(true)

  const handleSortChange = (field: SeatSortField): void => {
    if (field === sortField) {
      setSortAsc((prev) => !prev)
    } else {
      setSortField(field)
      setSortAsc(true)
    }
  }

  const sortedDepartures = useMemo(() => {
    const items = [...departures]

    items.sort((a, b) => {
      let comparison = 0
      switch (sortField) {
        case 'price':
          comparison = a.pricePerSeat.amount - b.pricePerSeat.amount
          break
        case 'date':
          comparison = new Date(a.date).getTime() - new Date(b.date).getTime()
          break
        case 'availableSeats':
          comparison = a.availableSeats - b.availableSeats
          break
        case 'departureTime':
          comparison = a.departureTime.localeCompare(b.departureTime)
          break
      }
      return sortAsc ? comparison : -comparison
    })

    return items
  }, [departures, sortField, sortAsc])

  // Loading State
  if (loading) {
    return (
      <div className={cn('space-y-4', className)} role="status" aria-label="Loading departures">
        <div className="flex items-center justify-center py-12">
          <span className="text-sm font-medium text-gray-500">Loading...</span>
        </div>
      </div>
    )
  }

  // Error State
  if (error) {
    return (
      <div className={cn('flex justify-center py-12', className)}>
        <ErrorState message={error} retry={onRetry ? { label: 'Retry', onClick: onRetry } : undefined} />
      </div>
    )
  }

  // Empty State
  if (departures.length === 0) {
    return (
      <div className={cn('py-12', className)}>
        <EmptyState
          icon={<SearchX className="h-12 w-12" />}
          title="No departures found"
          description="No seat-sharing departures match your search. Try different dates or destinations."
          action={onRetry ? { label: 'Search Again', onClick: onRetry } : undefined}
        />
      </div>
    )
  }

  return (
    <div className={cn('space-y-4', className)}>
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">
            Available Group Departures
          </h2>
          <p className="font-medium text-sm text-gray-500">
            {departures.length} departure{departures.length !== 1 ? 's' : ''} found
          </p>
        </div>
        <SortSelect
          sortField={sortField}
          sortAsc={sortAsc}
          onChange={handleSortChange}
        />
      </div>

      {/* Results List */}
      <div role="list" aria-label="Group departures" className="space-y-3">
        {sortedDepartures.map((departure) => (
          <DepartureRow
            key={departure.id}
            departure={departure}
            onJoinGroup={onJoinGroup}
          />
        ))}
      </div>

      {/* Pagination */}
      {totalPages && totalPages > 1 && onPageChange && (
        <>
          <Separator />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={onPageChange}
            totalItems={totalItems ?? departures.length}
          />
        </>
      )}
    </div>
  )
}

SeatResults.displayName = 'SeatResults'

// ─── Skeleton ─────────────────────────────────────────────────────────────────

/**
 * Skeleton row for SeatResults while data loads.
 *
 * @example
 * <SeatResultsSkeleton count={5} />
 */
export function SeatResultsSkeleton({ className }: SeatResultsSkeletonProps): JSX.Element {
  return (
    <div className={cn('flex items-center justify-center py-12', className)} aria-hidden="true">
      <span className="text-sm font-medium text-gray-500">Loading...</span>
    </div>
  )
}

SeatResultsSkeleton.displayName = 'SeatResultsSkeleton'
