/**
 * --------------------------------------------------------------------------
 * File Name: tour-detail.tsx
 * Description: Helicopter tour detail page layout inspired by Adventure Treks Nepal.
 *              Features breadcrumb, title + social share, hero banner carousel,
 *              sticky tab navigation, two-column content with quick-info sidebar.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useState, useCallback, useEffect, useRef, type JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Clock,
  Mountain,
  Users,
  Calendar,
  MapPin,
  Flag,
  Compass,
  Check,
  Phone,
  X,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Map as MapIcon,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';

import { ErrorState } from '@/components/ui/error-state';
import { Itinerary } from '@/components/features/trekking/itinerary/itinerary';
import { FAQAccordion } from '@/components/features/trekking/faq/faq';

import type { Trek } from '@/types/trek';
import { formatPrice, formatDuration } from '@/lib/formatters';
import { Routes } from '@/constants/routes';
import { siteConfig } from '@/config/site';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface TourDetailProps {
  /** Complete tour data */
  tour: Trek;
  /** Additional class names */
  className?: string;
}

export interface TourDetailSkeletonProps {
  /** Additional class names */
  className?: string;
}

export interface TourDetailErrorProps {
  /** Error message */
  message?: string;
  /** Retry callback */
  onRetry?: () => void;
}

// ─── Sub Component: Breadcrumb ───────────────────────────────────────────────

function Breadcrumb({ title }: { title: string }): JSX.Element {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
        <li>
          <Link href={Routes.HOME} className="hover:text-navy-700">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link href={Routes.TREKKING} className="hover:text-navy-700">
            Trekkings
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="text-navy-900" aria-current="page">
          {title}
        </li>
      </ol>
    </nav>
  );
}

// ─── Sub Component: Full-Width Hero Image Slider ──────────────────────────────

function HeroBanner({ images, title, duration }: { images: Trek['gallery']; title: string; duration?: Trek['duration'] }): JSX.Element {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const totalSlides = images.length;

  const goToNext = useCallback((): void => {
    if (totalSlides === 0) return;
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback((): void => {
    if (totalSlides === 0) return;
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = useCallback((index: number): void => {
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    if (isHovered || totalSlides <= 1) return;
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isHovered, totalSlides]);

  if (totalSlides === 0) {
    return (
      <section className="relative h-[50vh] w-full overflow-hidden bg-navy-900 sm:h-[80vh]">
        <div className="flex h-full items-center justify-center">
          <Mountain className="h-24 w-24 text-navy-300" aria-hidden="true" />
        </div>
      </section>
    );
  }

  return (
    <>
      <section
        className="group/slider relative h-[50vh] w-full overflow-hidden bg-black sm:h-[80vh]"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-roledescription="carousel"
        aria-label={`${title} image gallery`}
      >
        {/* Slides */}
        <div className="relative h-full w-full">
          {images.map((image, index) => (
            <div
              key={index}
              className={cn(
                'absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out',
                index === activeIndex ? 'opacity-100' : 'opacity-0',
              )}
              aria-hidden={index !== activeIndex}
            >
              <Image
                src={image.url}
                alt={image.alt || `${title} image ${index + 1}`}
                fill
                sizes="100vw"
                className="object-cover"
                priority={index === 0}
              />
            </div>
          ))}
        </div>

        {/* Gradient Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/60" />

        {/* Title + Breadcrumb Overlay (Bottom Left) */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 sm:pb-28 lg:px-8 lg:pb-32">
            {duration && (
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-gold-500 px-3 py-1 text-sm font-semibold text-white shadow-md sm:text-base">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {formatDuration(duration)}
              </div>
            )}
            <h1 className="max-w-4xl text-xl font-bold text-white drop-shadow-lg sm:text-2xl md:text-3xl lg:text-4xl">
              {title}
            </h1>
            <nav aria-label="Breadcrumb" className="mt-3">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-white/90">
                <li>
                  <Link href={Routes.HOME} className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={Routes.TREKKING} className="hover:text-white">
                    Trekkings
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-white" aria-current="page">
                  {title}
                </li>
              </ol>
            </nav>
          </div>
        </div>

        {/* Previous Arrow */}
        {totalSlides > 1 && (
          <button
            type="button"
            onClick={goToPrev}
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/30 p-3 text-white backdrop-blur-sm transition-all hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-6 sm:p-3.5"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
        )}

        {/* Next Arrow */}
        {totalSlides > 1 && (
          <button
            type="button"
            onClick={goToNext}
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/30 p-3 text-white backdrop-blur-sm transition-all hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6 sm:p-3.5"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
        )}

        {/* Dot Indicators */}
        {totalSlides > 1 && (
          <div className="absolute bottom-6 left-0 right-0 z-10 flex justify-center gap-2 sm:bottom-8">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`Go to image ${index + 1}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                className={cn(
                  'h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white',
                  index === activeIndex
                    ? 'w-8 bg-white'
                    : 'w-2 bg-white/50 hover:bg-white/80',
                )}
              />
            ))}
          </div>
        )}

        {/* Slide Counter (top-right corner under share) */}
        {totalSlides > 1 && (
          <div className="absolute bottom-6 right-4 z-10 rounded-full bg-gold-500 px-3 py-1 text-xs font-semibold text-white shadow-md sm:bottom-8 sm:right-6 sm:text-sm">
            {activeIndex + 1} / {totalSlides}
          </div>
        )}

        {/* Open Lightbox button (center bottom corner) */}
        <button
          type="button"
          onClick={() => setLightboxIndex(activeIndex)}
          className="absolute bottom-6 left-4 z-10 rounded-full bg-white/20 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/30 sm:hidden"
          aria-label="View fullscreen"
        >
          View
        </button>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-4 top-4 rounded-full bg-white/20 p-2 text-white transition-colors hover:bg-white/40"
            aria-label="Close gallery"
          >
            <X className="h-6 w-6" />
          </button>

          {lightboxIndex > 0 && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setLightboxIndex(lightboxIndex - 1); }}
              className="absolute left-4 rounded-full bg-white/20 p-2 text-white transition-colors hover:bg-white/40"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          <div
            className="relative h-full w-full max-w-6xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[lightboxIndex].url}
              alt={images[lightboxIndex].alt || `${title} image ${lightboxIndex + 1}`}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>

          {lightboxIndex < totalSlides - 1 && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setLightboxIndex(lightboxIndex + 1); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white transition-colors hover:bg-white/40"
              aria-label="Next image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}

          <div className="absolute bottom-4 text-sm text-white/70">
            {lightboxIndex + 1} / {totalSlides}
          </div>
        </div>
      )}
    </>
  );
}

// ─── Sub Component: Quick Info Sidebar ───────────────────────────────────────

function OverviewQuickInfoSection({ tour }: { tour: Trek }): JSX.Element {
  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 border-b border-gray-300 pb-2 text-2xl font-bold text-navy-900">
        Tour Overview
      </h2>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left: Overview */}
        <div className="prose prose-gray max-w-none text-gray-700">
          <p className="font-poppins text-base leading-relaxed text-gray-700">{tour.overview}</p>
          <p className="mt-3 font-poppins text-base leading-relaxed text-gray-700">
            This carefully curated adventure combines breathtaking natural beauty, authentic local culture, and
            well-planned logistics to deliver an unforgettable experience. From the moment you arrive, our experienced
            team takes care of every detail — including accommodation, meals, permits, and ground transportation — so
            you can focus entirely on enjoying the journey.
          </p>
          <p className="mt-3 font-poppins text-base leading-relaxed text-gray-700">
            Whether you are seeking a thrilling challenge, a peaceful escape into nature, or a chance to connect with
            local communities, this tour offers the perfect balance. You will be accompanied by certified local guides
            who bring deep knowledge of the terrain, history, and traditions, enriching your trip with stories and
            insights you would not find in any guidebook.
          </p>
        </div>

        {/* Right: Quick Info */}
        <div className="overflow-hidden rounded-xl bg-gradient-to-br from-navy-50 via-white to-gold-50 shadow-sm">
          {/* Header */}
          <div className="flex items-center gap-2 border-b border-navy-100 bg-gradient-to-r from-navy-700 to-navy-600 px-5 py-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
              <Compass className="h-4 w-4 text-white" aria-hidden="true" />
            </div>
            <h3 className="text-sm font-bold tracking-wide text-white uppercase">Quick Info</h3>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2">
            {[
              { icon: Clock, label: 'Duration', value: formatDuration(tour.duration), color: 'from-blue-500 to-blue-600' },
              { icon: TrendingUp, label: 'Trip Grade', value: 'Moderate', color: 'from-emerald-500 to-emerald-600' },
              { icon: Flag, label: 'Country', value: 'Nepal', color: 'from-rose-500 to-rose-600' },
              { icon: Mountain, label: 'Max Altitude', value: tour.maxAltitude, color: 'from-slate-600 to-slate-700' },
              { icon: MapPin, label: 'Starts', value: tour.routeInfo.origin, color: 'from-amber-500 to-amber-600' },
              { icon: MapPin, label: 'Ends', value: tour.routeInfo.destination, color: 'from-orange-500 to-orange-600' },
              { icon: Compass, label: 'Activities', value: 'Trekking', color: 'from-purple-500 to-purple-600' },
              { icon: Users, label: 'Group Size', value: tour.groupSize, color: 'from-cyan-500 to-cyan-600' },
              { icon: Calendar, label: 'Best Time', value: tour.bestSeason, color: 'from-pink-500 to-pink-600' },
            ].map((item) => (
              <div
                key={item.label}
                className="group flex items-center gap-3 rounded-lg border border-gray-300 bg-white p-3 transition-all hover:border-navy-200 hover:shadow-md"
              >
                <div
                  className={cn(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-sm transition-transform group-hover:scale-110',
                    item.color,
                  )}
                >
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                    {item.label}
                  </p>
                  <p className="truncate text-sm font-bold text-navy-900">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StickyBookingCard({ tour, onBookNow }: { tour: Trek; onBookNow: () => void }): JSX.Element {
  return (
    <div className="fixed bottom-6 right-6 z-30 w-80 max-w-[calc(100vw-2rem)] rounded-xl border-2 border-gold-500 bg-white p-5 shadow-xl">
      <p className="text-sm text-gray-500">Starting From</p>
      {tour.discountPercent != null && tour.discountPercent > 0 ? (
        <div className="mt-1">
          <p className="text-base text-gray-500 line-through font-medium">
            {formatPrice({ ...tour.price, amount: Math.round(tour.price.amount / (1 - tour.discountPercent / 100)) })}
          </p>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold text-navy-900">{formatPrice(tour.price)}</p>
            <Badge variant="warning" size="sm">{tour.discountPercent}% OFF</Badge>
          </div>
        </div>
      ) : (
        <p className="mt-1 text-2xl font-bold text-navy-900">{formatPrice(tour.price)}</p>
      )}
      <Button
        variant="primary"
        size="lg"
        className="mt-4 w-full bg-[#FD4620] text-base text-white hover:bg-[#ca3719]"
        onClick={onBookNow}
      >
        Book This Tour
      </Button>
      <a
        href={`tel:${siteConfig.phone}`}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-navy-200 bg-navy-50 py-2.5 text-sm font-medium text-navy-700 transition-colors hover:bg-navy-100"
      >
        <Phone className="h-4 w-4" />
        Call Us
      </a>
    </div>
  );
}

// ─── Sub Component: Route Map (SVG) ───────────────────────────────────────────

function RouteMapSVG({
  origin,
  destination,
  stops,
}: {
  origin: string
  destination: string
  stops: string[]
}): JSX.Element {
  const allPoints = [origin, ...stops, destination]
  const totalPoints = allPoints.length

  return (
    <div className="relative w-full overflow-hidden rounded-xl bg-gradient-to-br from-navy-50 to-navy-100 p-6" role="img" aria-label={`Route map from ${origin} to ${destination}`}>
      <svg
        viewBox="0 0 400 200"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          <pattern id="route-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="0.5" fill="#a3c4e4" opacity="0.5" />
          </pattern>
        </defs>
        <rect width="400" height="200" fill="url(#route-grid)" />

        {/* Soft glow behind the route */}
        <polyline
          points={allPoints
            .map((_, i) => {
              const x = (i / (totalPoints - 1)) * 340 + 30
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

        {/* Main route line */}
        <polyline
          points={allPoints
            .map((_, i) => {
              const x = (i / (totalPoints - 1)) * 340 + 30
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

        {/* Waypoints */}
        {allPoints.map((point, i) => {
          const x = (i / (totalPoints - 1)) * 340 + 30
          const y = 100 + Math.sin((i / (totalPoints - 1)) * Math.PI) * 40
          const isEndpoint = i === 0 || i === totalPoints - 1

          return (
            <g key={point}>
              <circle
                cx={x}
                cy={y}
                r={isEndpoint ? 10 : 7}
                fill={isEndpoint ? '#1d4ed8' : '#3b82f6'}
                opacity={isEndpoint ? 0.2 : 0.15}
              />
              <circle
                cx={x}
                cy={y}
                r={isEndpoint ? 6 : 4}
                fill={isEndpoint ? '#1e40af' : '#2563eb'}
                stroke="white"
                strokeWidth="2"
              />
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

// ─── Sub Component: Altitude Chart (SVG) ─────────────────────────────────────

function AltitudeChart({
  days,
  maxAltitude,
}: {
  days: { title: string; altitude?: string }[]
  maxAltitude: string
}): JSX.Element | null {
  // Parse altitude strings like "4,200m" or "4200 m" into numbers
  const points = days
    .map((day, idx) => {
      if (!day.altitude) return null
      const numeric = parseInt(day.altitude.replace(/[^0-9]/g, ''), 10)
      if (Number.isNaN(numeric) || numeric <= 0) return null
      return { day: idx + 1, title: day.title, altitude: numeric }
    })
    .filter((p): p is { day: number; title: string; altitude: number } => p !== null)

  if (points.length === 0) return null

  const maxAlt = Math.max(...points.map((p) => p.altitude), 1000)
  const minAlt = Math.min(...points.map((p) => p.altitude), 0)
  const range = maxAlt - minAlt || 1
  const padding = 20
  const chartHeight = 180
  const chartWidth = 600
  const innerHeight = chartHeight - padding * 2

  return (
    <div
      className="relative w-full overflow-hidden rounded-xl border border-gray-200 bg-white p-5"
      role="img"
      aria-label={`Altitude profile for this tour with a maximum altitude of ${maxAltitude}`}
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-100 text-navy-600">
            <TrendingUp className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Altitude Profile</p>
            <p className="text-sm font-bold text-navy-900">Max: {maxAltitude}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500">Day-by-day</p>
          <p className="text-sm font-bold text-navy-900">{points.length} stops</p>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        className="h-44 w-full"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Horizontal grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((p) => {
          const y = padding + innerHeight * (1 - p)
          return (
            <g key={p}>
              <line
                x1={padding}
                x2={chartWidth - padding}
                y1={y}
                y2={y}
                stroke="#e5e7eb"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <text
                x={chartWidth - padding + 4}
                y={y + 3}
                className="text-[9px]"
                fill="#9ca3af"
              >
                {Math.round(minAlt + range * p)}m
              </text>
            </g>
          )
        })}

        {/* Filled area under the line */}
        <path
          d={`M ${padding} ${padding + innerHeight} ` +
            points
              .map((p, i) => {
                const x = padding + (i / (points.length - 1 || 1)) * (chartWidth - padding * 2)
                const y = padding + innerHeight - ((p.altitude - minAlt) / range) * innerHeight
                return `L ${x} ${y}`
              })
              .join(' ') +
            ` L ${padding + (chartWidth - padding * 2)} ${padding + innerHeight} Z`}
          fill="url(#altitude-gradient)"
          opacity="0.4"
        />

        {/* Altitude line */}
        <path
          d={points
            .map((p, i) => {
              const x = padding + (i / (points.length - 1 || 1)) * (chartWidth - padding * 2)
              const y = padding + innerHeight - ((p.altitude - minAlt) / range) * innerHeight
              return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
            })
            .join(' ')}
          fill="none"
          stroke="#1e40af"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <defs>
          <linearGradient id="altitude-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Altitude points */}
        {points.map((p, i) => {
          const x = padding + (i / (points.length - 1 || 1)) * (chartWidth - padding * 2)
          const y = padding + innerHeight - ((p.altitude - minAlt) / range) * innerHeight
          return (
            <g key={`${p.day}-${p.altitude}`}>
              <circle cx={x} cy={y} r="5" fill="#1e40af" stroke="white" strokeWidth="2" />
              <text
                x={x}
                y={y - 10}
                textAnchor="middle"
                className="text-[9px] font-semibold"
                fill="#1e3a5f"
              >
                {p.altitude}m
              </text>
            </g>
          )
        })}
      </svg>

      {/* Day labels below chart */}
      <div className="mt-2 flex justify-between text-[10px] font-medium text-gray-500">
        {points.map((p) => (
          <span key={`label-${p.day}`} className="text-center" style={{ width: `${100 / points.length}%` }}>
            D{p.day}
          </span>
        ))}
      </div>
    </div>
  )
}

// ─── Sub Component: Combined Tour Details ────────────────────────────────────

function TourDetailsContent({ tour }: { tour: Trek }): JSX.Element {
  return (
    <>
      {/* Highlights */}
      <div>
        <h2 className="mb-3 border-b border-gray-300 pb-2 text-2xl font-bold text-navy-900">Highlights</h2>
        <ul className="space-y-2">
          {(() => {
            const fallbackHighlights = [
              'Breathtaking panoramic views of the Himalayan mountain range',
              'Visit to traditional Sherpa, Tamang, or Magar villages along the trail',
              'Sunrise and sunset viewings from scenic ridgelines and viewpoints',
              'Cross iconic high-altitude mountain passes with stunning vistas',
              'Exploration of pristine glacial lakes and alpine meadows',
              'Visit ancient Buddhist monasteries, stupas, and prayer wheels',
              'Encounter diverse wildlife and unique high-altitude flora',
              'Trek through lush rhododendron, pine, and bamboo forests',
              'Authentic cultural exchange with warm local mountain communities',
              'Taste traditional Nepali cuisine and local highland specialties',
              'Walk through dramatic river valleys and suspension bridges',
              'Photograph snow-capped peaks, glaciers, and untouched landscapes',
              'Reach the trip\'s highest point with rewarding 360° mountain views',
              'Comfortable teahouse or lodge accommodation with local hospitality',
              'Experienced English-speaking trekking guide with first-aid training',
            ];

            // Combine dynamic tour highlights with fallback ones, ensuring exactly 15 unique items
            const seen = new Set<string>();
            const combined: string[] = [];
            for (const h of tour.highlights) {
              const trimmed = h.trim();
              if (trimmed && !seen.has(trimmed.toLowerCase()) && combined.length < 15) {
                seen.add(trimmed.toLowerCase());
                combined.push(trimmed);
              }
            }
            for (const h of fallbackHighlights) {
              if (combined.length >= 15) break;
              if (!seen.has(h.toLowerCase())) {
                seen.add(h.toLowerCase());
                combined.push(h);
              }
            }

            return combined.map((highlight, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-base text-gray-700"
              >
                <span
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-navy-500"
                  aria-hidden="true"
                />
                {highlight}
              </li>
            ));
          })()}
        </ul>
      </div>

      {/* Route Map + Altitude Chart - moved out to render after Itinerary */}


      {/* Cost Details */}
      <div>
        <h2 className="mb-3 border-b border-gray-300 pb-2 text-2xl font-bold text-navy-900">Cost Details</h2>
        <h3 className="mb-3 text-lg font-semibold text-gray-900">Price Includes</h3>
        <ul className="space-y-2">
          {[
            'Airport pickup and drop-off in a private vehicle',
            'All ground transportation as per the itinerary',
            'Accommodation in teahouses, lodges, or 3-star hotels during the trek',
            'All meals (breakfast, lunch, and dinner) during the trek',
            'Experienced English-speaking trekking guide with first-aid training',
            'Porter service (usually 1 porter for every 2 trekkers)',
            'TIMS card and all required national park / conservation area permits',
            'First-aid kit and basic medical support during the trek',
            'Pre-trip briefing and trek planning assistance',
            'Welcome and farewell dinners in the city',
            'Daily oxygen level and blood pressure monitoring at high altitude',
            'Trekking map, duffel bag, and trip completion certificate',
          ].map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-base text-gray-700">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-green-200 bg-green-50">
                <Check className="h-3 w-3 text-green-600" strokeWidth={3} aria-hidden="true" />
              </span>
              {item}
            </li>
          ))}
        </ul>
        <h3 className="mb-3 mt-6 text-lg font-semibold text-gray-900">Price Excludes</h3>
        <ul className="space-y-2">
          {[
            'International airfare to and from Nepal',
            'Nepal entry visa fees (available on arrival at the airport)',
            'Travel and medical insurance (mandatory for all trekkers)',
            'Personal expenses such as laundry, phone calls, and internet',
            'Extra snacks, soft drinks, bottled water, and alcoholic beverages',
            'Tips and gratuities for guides, porters, and drivers',
            'Personal trekking gear and equipment (sleeping bag, down jacket, etc.)',
            'Extra nights of accommodation in the city due to early arrival, late departure, or flight delays',
            'Rescue operations and emergency evacuation costs in case of unforeseen events',
            'Additional costs caused by natural disasters, landslides, strikes, or weather conditions',
            'Personal medication and first-aid expenses',
            'Souvenirs and items of a personal nature',
          ].map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-base text-gray-700">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-red-200 bg-red-50">
                <X className="h-3 w-3 text-red-600" strokeWidth={3} aria-hidden="true" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

    </>
  );
}

function RouteMapContent({ tour }: { tour: Trek }): JSX.Element {
  return (
    <div>
      <h2 className="mb-3 border-b border-gray-300 pb-2 text-2xl font-bold text-navy-900">
        Route Map
      </h2>
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-100 text-navy-600">
          <MapIcon className="h-4 w-4" aria-hidden="true" />
        </div>
        <h3 className="text-base font-semibold text-gray-700">
          {tour.routeInfo.origin} → {tour.routeInfo.destination}
        </h3>
      </div>
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
        <Image
          src={tour.gallery[0]?.url ?? '/placeholder-route.svg'}
          alt={tour.gallery[0]?.alt || `${tour.title} route map`}
          fill
          sizes="(max-width: 768px) 100vw, 720px"
          className="object-cover"
        />
      </div>
    </div>
  );
}

function FixDepartureContent({ tourTitle }: { tourTitle: string }): JSX.Element {
  // Pre-scheduled upcoming fix departure dates (placeholder - replace with API data later)
  const fixDates: string[] = [
    '2026-07-05',
    '2026-07-19',
    '2026-08-02',
  ];

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    groupSize: '1',
    message: '',
  });

  const openBookingModal = (date: string): void => {
    setSelectedDate(date);
    setModalOpen(true);
  };

  const closeModal = (): void => {
    setModalOpen(false);
    setFormData({ name: '', email: '', phone: '', country: '', groupSize: '1', message: '' });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    // Placeholder: in real app this would submit to the backend
    // eslint-disable-next-line no-console
    console.log('Fix Departure Booking:', { tour: tourTitle, date: selectedDate, ...formData });
    closeModal();
  };

  const formatDate = (date: string): string => {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div>
      <h2 className="mb-3 border-b border-gray-300 pb-2 text-2xl font-bold text-navy-900">
        Fix Departure
      </h2>
      <div className="rounded-xl border border-navy-100 bg-navy-50/50 p-5">
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-100 text-navy-600">
            <Calendar className="h-4 w-4" aria-hidden="true" />
          </div>
          <h3 className="text-base font-semibold text-navy-900">
            Choose your preferred travel date
          </h3>
        </div>
        <p className="font-poppins text-base leading-relaxed text-gray-700">
          A <strong>fixed departure</strong> means the trip runs on pre-scheduled dates throughout the year,
          giving you the flexibility to pick the date that best fits your travel plans. Each departure is
          guaranteed to operate once a minimum number of participants is reached, and our team coordinates all
          logistics, guides, accommodation, and transportation in advance so you can simply show up and enjoy
          the journey.
        </p>
        <p className="mt-3 font-poppins text-base leading-relaxed text-gray-700">
          Fixed departures are ideal for solo travelers, small groups, and anyone who prefers a structured
          schedule with the reassurance of traveling alongside like-minded adventurers. If you would like a
          private trip on a custom date, please contact our team and we will be happy to arrange one for you.
        </p>

        {/* Upcoming Fix Departure Dates */}
        <div className="mt-5">
          <h4 className="mb-2 text-sm font-semibold text-navy-900">Upcoming Departure Dates</h4>
          <ul className="flex flex-col gap-2">
            {fixDates.map((date) => {
              const d = new Date(date);
              const formatted = d.toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              });
              return (
                <li
                  key={date}
                  className="flex flex-col items-stretch gap-2 rounded-md border border-navy-200 bg-white px-3 py-2 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-2 text-sm font-medium text-navy-800">
                    <Calendar className="h-4 w-4 text-navy-600" aria-hidden="true" />
                    {formatted}
                  </div>
                  <Button
                    type="button"
                    onClick={() => openBookingModal(date)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-md bg-gold-500 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                  >
                    Book Fix Departure
                  </Button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Booking Modal */}
      <Modal
        open={modalOpen}
        onOpenChange={(open) => !open && closeModal()}
        title="Book Fix Departure"
        size="xl"
        className="border border-gold-500"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Trip & Date Header */}
          <div className="rounded-lg border border-navy-200 bg-navy-50 p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-navy-600">Trip</p>
            <p className="text-sm font-bold text-navy-900">{tourTitle}</p>
            {selectedDate && (
              <>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-navy-600">
                  Departure Date
                </p>
                <p className="text-sm font-bold text-navy-900">{formatDate(selectedDate)}</p>
              </>
            )}
          </div>

          {/* Name */}
          <div>
            <label htmlFor="booking-name" className="mb-1 block text-sm font-semibold text-gray-800">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="booking-name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-md border border-[#9ca3af] bg-white px-3 py-2.5 text-sm text-gray-800 focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-200"
              placeholder="Enter your full name"
            />
          </div>

          {/* Email & Phone */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="booking-email" className="mb-1 block text-sm font-semibold text-gray-800">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                id="booking-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full rounded-md border border-[#9ca3af] bg-white px-3 py-2.5 text-sm text-gray-800 focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-200"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="booking-phone" className="mb-1 block text-sm font-semibold text-gray-800">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                id="booking-phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full rounded-md border border-[#9ca3af] bg-white px-3 py-2.5 text-sm text-gray-800 focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-200"
                placeholder="+977 9800000000"
              />
            </div>
          </div>

          {/* Country & Group Size */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="booking-country" className="mb-1 block text-sm font-semibold text-gray-800">
                Country
              </label>
              <input
                id="booking-country"
                type="text"
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                className="w-full rounded-md border border-[#9ca3af] bg-white px-3 py-2.5 text-sm text-gray-800 focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-200"
                placeholder="Your country"
              />
            </div>
            <div>
              <label htmlFor="booking-group" className="mb-1 block text-sm font-semibold text-gray-800">
                Group Size
              </label>
              <select
                id="booking-group"
                value={formData.groupSize}
                onChange={(e) => setFormData({ ...formData, groupSize: e.target.value })}
                className="w-full appearance-none rounded-md border border-[#9ca3af] bg-white pl-3 pr-9 py-2.5 text-sm text-gray-800 focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-200"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23031D40' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e\")",
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 0.7rem center',
                  backgroundSize: '1rem',
                }}
              >
                <option value="1">1 person</option>
                <option value="2">2 people</option>
                <option value="3">3 people</option>
                <option value="4">4 people</option>
                <option value="5-7">5–7 people</option>
                <option value="8+">8+ people</option>
              </select>
            </div>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="booking-message" className="mb-1 block text-sm font-semibold text-gray-800">
              Special Requests (optional)
            </label>
            <textarea
              id="booking-message"
              rows={3}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full rounded-md border border-[#9ca3af] bg-white px-3 py-2.5 text-sm text-gray-800 focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-200"
              placeholder="Any dietary needs, accessibility requirements, or questions?"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col-reverse gap-2 border-t border-gray-300 pt-4 sm:flex-row sm:justify-end">
            <Button
              type="button"
              onClick={closeModal}
              className="rounded-lg border border-[#9ca3af] bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="rounded-lg bg-gold-500 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-gold-400"
            >
              Book Fix Departure
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

function AltitudeChartContent({ tour }: { tour: Trek }): JSX.Element {
  return (
    <div>
      <h2 className="mb-3 border-b border-gray-300 pb-2 text-2xl font-bold text-navy-900">
        Altitude Chart
      </h2>
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-100 text-navy-600">
          <TrendingUp className="h-4 w-4" aria-hidden="true" />
        </div>
        <h3 className="text-base font-semibold text-gray-700">
          Maximum Altitude: {tour.maxAltitude}
        </h3>
      </div>
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
        <Image
          src={tour.gallery[0]?.url ?? '/placeholder-altitude.svg'}
          alt={tour.gallery[0]?.alt || `${tour.title} altitude profile`}
          fill
          sizes="(max-width: 768px) 100vw, 720px"
          className="object-cover"
        />
      </div>
    </div>
  );
}

function EssentialInfoContent({ tour }: { tour: Trek }): JSX.Element {
  return (
    <div>
      <h2 className="mb-3 border-b border-gray-300 pb-2 text-2xl font-bold text-navy-900">Essential Info</h2>

      <p className="mb-5 font-poppins text-base leading-relaxed text-gray-700">
        To ensure a smooth and enjoyable experience, please review the following essential information before
        booking. These details cover documents, health preparation, packing recommendations, and our booking
        policies to help you prepare with confidence.
      </p>

      {/* Documents Required */}
      <div className="mb-5">
        <h3 className="mb-2 text-base font-semibold text-navy-900">Documents Required</h3>
        <ul className="list-disc space-y-2 pl-4 font-poppins text-base text-gray-700">
          <li>Valid passport with at least 6 months validity from the travel date</li>
          <li>Travel visa (obtainable on arrival or online in advance, depending on nationality)</li>
          <li>Two passport-sized photographs for permits and registrations</li>
          <li>Travel insurance policy with emergency medical and evacuation coverage</li>
          <li>Printed and digital copies of your booking confirmation and itinerary</li>
        </ul>
      </div>

      {/* Health & Fitness */}
      <div className="mb-5">
        <h3 className="mb-2 text-base font-semibold text-navy-900">Health &amp; Fitness</h3>
        <ul className="list-disc space-y-2 pl-4 font-poppins text-base text-gray-700">
          <li>A reasonable level of fitness is required; participants should be able to walk for several hours a day</li>
          <li>Consult your doctor for altitude-related concerns if the tour involves high-altitude regions</li>
          <li>Carry a personal first-aid kit including prescribed medications</li>
          <li>Stay hydrated and allow time for proper acclimatization when needed</li>
        </ul>
      </div>

      {/* What to Pack */}
      <div className="mb-5">
        <h3 className="mb-2 text-base font-semibold text-navy-900">What to Pack</h3>
        <ul className="list-disc space-y-2 pl-4 font-poppins text-base text-gray-700">
          <li>Layered clothing suitable for varying temperatures and weather conditions</li>
          <li>Waterproof jacket, sturdy hiking boots, and comfortable daypack</li>
          <li>Sunscreen, sunglasses, and a wide-brimmed hat for sun protection</li>
          <li>Reusable water bottle, headlamp, and power bank</li>
          <li>Personal toiletries, quick-dry towel, and any personal medications</li>
        </ul>
      </div>

      {/* Travel Insurance */}
      <div className="mb-5">
        <h3 className="mb-2 text-base font-semibold text-navy-900">Travel Insurance</h3>
        <p className="font-poppins text-base leading-relaxed text-gray-700">
          Comprehensive travel insurance covering trip cancellation, medical emergencies, hospitalization, and
          emergency evacuation is mandatory for all participants. Please ensure your policy is valid for the full
          duration of the trip and includes the specific activities involved in the itinerary.
        </p>
      </div>

      {/* Booking & Cancellation */}
      <div className="mb-5">
        <h3 className="mb-2 text-base font-semibold text-navy-900">Booking &amp; Cancellation</h3>
        <ul className="list-disc space-y-2 pl-4 font-poppins text-base text-gray-700">
          <li>A 30% deposit is required to confirm your booking; the balance is due 30 days before departure</li>
          <li>Free cancellation up to 45 days before the trip start date</li>
          <li>Cancellations made 30–45 days prior incur a 25% fee of the total trip cost</li>
          <li>No-shows and last-minute cancellations (within 30 days) are non-refundable</li>
          <li>Full details will be shared in your booking confirmation email</li>
        </ul>
      </div>

      {/* Tour-specific info from API (if any) */}
      {tour.essentialInfo && tour.essentialInfo.length > 0 && (
        <div className="mt-6 flex flex-col gap-4 border-t border-gray-200 pt-5">
          <h3 className="text-base font-semibold text-navy-900">Additional Information</h3>
          {tour.essentialInfo.map((section) => (
            <div key={section.title}>
              <h4 className="mb-2 text-sm font-semibold text-navy-900">{section.title}</h4>
              <ul className="list-disc space-y-2 pl-4 text-base text-gray-700">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {tour.essentialInfoNote && (
        <div className="mt-5 rounded-lg border border-gold-200 bg-gold-50 p-4">
          <p className="font-poppins text-base leading-relaxed text-navy-800">{tour.essentialInfoNote}</p>
        </div>
      )}
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

/**
 * Helicopter tour detail page component matching the Adventure Treks Nepal layout.
 *
 * @example
 * <TourDetail tour={tour} />
 */
export function TourDetail({ tour, className }: TourDetailProps): JSX.Element {
  const router = useRouter();

  const handleBookNow = useCallback((): void => {
    router.push(`/checkout?tourId=${encodeURIComponent(tour.slug)}&type=trekking`);
  }, [router, tour.slug]);

  return (
    <article className={cn('min-h-screen bg-gray-50', className)}>
      {/* Top Section: Full-Width 100vh Image Slider */}
      <HeroBanner images={tour.gallery} title={tour.title} duration={tour.duration} />

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <main className="space-y-6">
          {/* Standalone Section: Overview & Quick Info - Full Width */}
          <OverviewQuickInfoSection tour={tour} />

          {/* Main Card with Remaining Sections */}
          <div className="rounded-xl border border-gray-300 bg-white p-6 shadow-sm space-y-10">
            <TourDetailsContent tour={tour} />

            <Itinerary days={tour.itinerary} />

            <RouteMapContent tour={tour} />

            <FixDepartureContent tourTitle={tour.title} />

            <AltitudeChartContent tour={tour} />

            <EssentialInfoContent tour={tour} />

            <FAQAccordion faqs={tour.faqs} />
          </div>
        </main>
      </div>

      {/* Sticky Booking Card - Bottom Right */}
      <StickyBookingCard tour={tour} onBookNow={handleBookNow} />

      {/* Bottom CTA removed — Book This Tour is in the sidebar */}
    </article>
  );
}

TourDetail.displayName = 'TourDetail';

// ─── Skeleton ─────────────────────────────────────────────────────────────────

/**
 * Skeleton loader for TourDetail while data is being fetched.
 *
 * @example
 * <TourDetailSkeleton />
 */
export function TourDetailSkeleton({ className }: TourDetailSkeletonProps): JSX.Element {
  return (
    <div className={cn('flex items-center justify-center py-12', className)} aria-hidden="true">
      <span className="text-sm font-medium text-gray-500">Loading...</span>
    </div>
  );
}

TourDetailSkeleton.displayName = 'TourDetailSkeleton';

// ─── Error State ──────────────────────────────────────────────────────────────

/**
 * Error state for TourDetail when tour data fails to load.
 *
 * @example
 * <TourDetailError message="Tour not found" onRetry={() => refetch()} />
 */
export function TourDetailError({ message, onRetry }: TourDetailErrorProps): JSX.Element {
  return (
    <div className="py-16">
      <ErrorState
        message={message ?? 'Failed to load tour details'}
        retry={onRetry ? { label: 'Try Again', onClick: onRetry } : undefined}
      />
    </div>
  );
}

TourDetailError.displayName = 'TourDetailError';
