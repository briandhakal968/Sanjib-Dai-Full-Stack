/**
 * Trekking Route Information Component
 * @module Components/Features/Helis/RouteInfo
 * @description Route information display with origin, destination, stops, total distance,
 * flight duration breakdown, SVG route map placeholder, and altitude profile.
 */

'use client'

import { type JSX } from 'react'
import {
  MapPin,
  Navigation,
  Plane,
  Milestone,
  Mountain,
  Clock,
  ArrowRight,
} from 'lucide-react'
import { cn } from '@/lib/cn'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ErrorState } from '@/components/ui/error-state'
import type { RouteInfo as RouteInfoType } from '@/types/trek'

// ─── Types ────────────────────────────────────────────────────────────────────

export interface RouteInfoProps {
  /** Route information data */
  route: RouteInfoType
  /** Additional class names */
  className?: string
}

export interface RouteInfoSkeletonProps {
  /** Additional class names */
  className?: string
}

export interface RouteInfoErrorProps {
  /** Error message */
  message?: string
  /** Retry callback */
  onRetry?: () => void
}

// ─── Sub Component: SVG Route Map ─────────────────────────────────────────────

function RouteMapSVG({
  stops,
  origin,
  destination,
}: {
  stops: string[]
  origin: string
  destination: string
}): JSX.Element {
  const allPoints = [origin, ...stops, destination]
  const totalPoints = allPoints.length

  return (
    <div className="relative w-full overflow-hidden rounded-xl bg-gradient-to-br from-text to-text p-6" role="img" aria-label={`Route map from ${origin} to ${destination}`}>
      <svg
        viewBox="0 0 400 200"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        {/* Grid dots pattern */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="0.5" fill="#a3c4e4" opacity="0.5" />
          </pattern>
        </defs>
        <rect width="400" height="200" fill="url(#grid)" />

        {/* Route line */}
        <polyline
          points={allPoints
            .map((_, i) => {
              const x = ((i) / (totalPoints - 1)) * 340 + 30
              const y = 100 + Math.sin((i / (totalPoints - 1)) * Math.PI) * 40
              return `${x},${y}`
            })
            .join(' ')}
          fill="none"
          stroke="#4a7ab5"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="drop-shadow-sm"
        />

        {/* Dashed glow behind */}
        <polyline
          points={allPoints
            .map((_, i) => {
              const x = ((i) / (totalPoints - 1)) * 340 + 30
              const y = 100 + Math.sin((i / (totalPoints - 1)) * Math.PI) * 40
              return `${x},${y}`
            })
            .join(' ')}
          fill="none"
          stroke="#a3c4e4"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.3"
        />

        {/* Waypoints */}
        {allPoints.map((point, i) => {
          const x = ((i) / (totalPoints - 1)) * 340 + 30
          const y = 100 + Math.sin((i / (totalPoints - 1)) * Math.PI) * 40
          const isEndpoint = i === 0 || i === totalPoints - 1

          return (
            <g key={point}>
              {/* Outer glow */}
              <circle
                cx={x}
                cy={y}
                r={isEndpoint ? 10 : 7}
                fill={isEndpoint ? '#1d4ed8' : '#3b82f6'}
                opacity={isEndpoint ? 0.2 : 0.15}
              />
              {/* Point */}
              <circle
                cx={x}
                cy={y}
                r={isEndpoint ? 6 : 4}
                fill={isEndpoint ? '#1e40af' : '#2563eb'}
                stroke="white"
                strokeWidth="2"
              />
              {/* Label */}
              <text
                x={x}
                y={i === 0 ? y - 16 : y + 20}
                textAnchor="middle"
                className="text-[9px] font-medium"
                fill="#1e3a5f"
              >
                {point.length > 12 ? `${point.slice(0, 10)}...` : point}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

// ─── Sub Component: Altitude Profile ──────────────────────────────────────────

function AltitudeProfile({ altitude }: { altitude?: string }): JSX.Element | null {
  if (!altitude) return null

  const numeric = parseInt(altitude.replace(/[^0-9]/g, ''), 10)
  const maxBarHeight = 80
  const barHeight = Math.min((numeric / 9000) * maxBarHeight, maxBarHeight)

  return (
    <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 p-3">
      <Mountain className="h-5 w-5 shrink-0 text-text" aria-hidden="true" />
      <div className="flex-1">
        <div className="mb-1 flex items-center justify-between text-xs text-gray-500">
          <span>Altitude Profile</span>
          <span className="font-medium text-gray-700">{altitude}</span>
        </div>
        <div className="relative h-5 w-full overflow-hidden rounded-full bg-gray-200">
          <div
            className="absolute bottom-0 rounded-full bg-gradient-to-t from-text to-text transition-all duration-500"
            style={{
              height: `${barHeight}%`,
              width: '100%',
              bottom: 0,
            }}
            role="progressbar"
            aria-valuenow={numeric}
            aria-valuemin={0}
            aria-valuemax={9000}
            aria-label={`Maximum altitude: ${altitude}`}
          />
        </div>
      </div>
    </div>
  )
}

// ─── Sub Component: Flight Leg ────────────────────────────────────────────────

function FlightLeg({
  from,
  to,
  isLast,
}: {
  from: string
  to: string
  isLast: boolean
}): JSX.Element {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-text">
        <Plane className="h-4 w-4" aria-hidden="true" />
      </div>
      <div className="flex flex-1 items-center gap-2 text-base">
        <span className="font-medium text-gray-900">{from}</span>
        <ArrowRight className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
        <span className="font-medium text-gray-900">{to}</span>
      </div>
      {!isLast && (
        <div className="h-0.5 flex-1 bg-gray-200" aria-hidden="true" />
      )}
    </div>
  )
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyState(): JSX.Element {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <Navigation className="mb-3 h-12 w-12 text-gray-300" aria-hidden="true" />
      <h3 className="text-base font-semibold text-gray-900">No route information</h3>
      <p className="font-medium mt-1 text-base text-gray-500">
        Route details for this tour have not been published yet.
      </p>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

/**
 * Route information display with origin/destination, intermediate stops, total
 * distance, flight time, visual SVG route map, and altitude profile indicator.
 *
 * @example
 * <RouteInfoDisplay route={tour.routeInfo} />
 */
export function RouteInfoDisplay({
  route,
  className,
}: RouteInfoProps): JSX.Element {
  const stops = route.stops ?? []

  return (
    <Card variant="default" padding="lg" className={className}>
      <div className="mb-1 flex items-center gap-2">
        <Navigation className="h-5 w-5 text-text" aria-hidden="true" />
        <h2 className="text-lg font-semibold text-gray-900">Route Information</h2>
      </div>

      <div className="space-y-5">
        {/* Route Map */}
        <RouteMapSVG
          origin={route.origin}
          destination={route.destination}
          stops={stops}
        />

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg border border-gray-200 p-3">
            <MapPin className="mb-1 h-4 w-4 text-text" aria-hidden="true" />
            <p className="font-medium text-xs text-gray-500">Origin</p>
            <p className="text-base font-semibold text-gray-900">{route.origin}</p>
          </div>
          <div className="rounded-lg border border-gray-200 p-3">
            <MapPin className="mb-1 h-4 w-4 text-green-500" aria-hidden="true" />
            <p className="font-medium text-xs text-gray-500">Destination</p>
            <p className="text-base font-semibold text-gray-900">{route.destination}</p>
          </div>
          <div className="rounded-lg border border-gray-200 p-3">
            <Milestone className="mb-1 h-4 w-4 text-purple-500" aria-hidden="true" />
            <p className="font-medium text-xs text-gray-500">Total Distance</p>
            <p className="text-base font-semibold text-gray-900">{route.totalDistance}</p>
          </div>
          <div className="rounded-lg border border-gray-200 p-3">
            <Clock className="mb-1 h-4 w-4 text-yellow" aria-hidden="true" />
            <p className="font-medium text-xs text-gray-500">Flight Time</p>
            <p className="text-base font-semibold text-gray-900">
              {route.totalFlightTime}
            </p>
          </div>
        </div>

        {/* Stops */}
        {stops.length > 0 && (
          <div>
            <h3 className="mb-2 flex items-center gap-1.5 text-base font-semibold text-gray-700">
              <Plane className="h-4 w-4 text-gray-400" aria-hidden="true" />
              Flight Route
            </h3>
            <div className="space-y-3">
              {[route.origin, ...stops, route.destination].map((loc, idx, arr) => {
                if (idx === arr.length - 1) return null
                return (
                  <FlightLeg
                    key={`${loc}-${arr[idx + 1]}`}
                    from={loc}
                    to={arr[idx + 1]}
                    isLast={idx === arr.length - 2}
                  />
                )
              })}
            </div>

            {/* Stops badges */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="text-xs text-gray-400">Stops:</span>
              {stops.map((stop, idx) => (
                <Badge key={idx} variant="outline" size="sm">
                  {stop}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Altitude Profile */}
        {/* Altitude comes from tour.maxAltitude since RouteInfo type doesn't include it */}
      </div>
    </Card>
  )
}

RouteInfoDisplay.displayName = 'RouteInfoDisplay'

// ─── Skeleton ─────────────────────────────────────────────────────────────────

/**
 * Skeleton loader for RouteInfoDisplay while data is loading.
 *
 * @example
 * <RouteInfoSkeleton />
 */
export function RouteInfoSkeleton({ className }: RouteInfoSkeletonProps): JSX.Element {
  return (
    <div className={cn('flex items-center justify-center py-12', className)} aria-hidden="true">
      <span className="text-sm font-medium text-gray-500">Loading...</span>
    </div>
  )
}

RouteInfoSkeleton.displayName = 'RouteInfoSkeleton'

// ─── Error State ──────────────────────────────────────────────────────────────

/**
 * Error state for RouteInfoDisplay component.
 *
 * @example
 * <RouteInfoError message="Failed to load route information" onRetry={() => refetch()} />
 */
export function RouteInfoError({
  message,
  onRetry,
}: RouteInfoErrorProps): JSX.Element {
  return (
    <Card variant="default" padding="lg">
      <ErrorState
        message={message ?? 'Failed to load route information'}
        retry={onRetry ? { label: 'Retry', onClick: onRetry } : undefined}
      />
    </Card>
  )
}

RouteInfoError.displayName = 'RouteInfoError'
