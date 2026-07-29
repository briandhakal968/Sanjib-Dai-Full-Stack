/**
 * --------------------------------------------------------------------------
 * File Name: tour-detail.tsx
 * Description: Tour detail page layout.
 *              Features breadcrumb, title + social share, hero banner carousel,
 *              sticky tab navigation, two-column content with quick-info sidebar.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useState, useCallback, useEffect, useRef, Suspense, lazy, type JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import {
  Clock,
  Mountain,
  Users,
  Calendar,
  MapPin,
  Flag,
  Check,
  MessageCircle,
  X,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Map as MapIcon,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { Skeleton, SkeletonText } from '@/components/ui/skeleton';

import { ErrorState } from '@/components/ui/error-state';

import type { Trek } from '@/types/trek';
import { formatPrice, formatDuration } from '@/lib/formatters';
import { resolveMediaUrl } from '@/lib/utils';
import { Routes } from '@/constants/routes';
import { siteConfig } from '@/config/site';

// Lazy-loaded below-the-fold sections. They render only after the hero
// is painted so the user sees the first content immediately.
const ItineraryLazy = lazy(() =>
  import('@/components/features/trekking/itinerary/itinerary').then((m) => ({ default: m.Itinerary })),
);
const FAQLazy = lazy(() =>
  import('@/components/features/trekking/faq/faq').then((m) => ({ default: m.FAQAccordion })),
);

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
          <Link href={Routes.HOME} className="hover:text-text">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link href={Routes.TREKKING} className="hover:text-text">
            Trekkings
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="text-text" aria-current="page">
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

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent): void => {
      if (e.key === 'ArrowLeft' && lightboxIndex > 0) {
        setLightboxIndex(lightboxIndex - 1)
      } else if (e.key === 'ArrowRight' && lightboxIndex < totalSlides - 1) {
        setLightboxIndex(lightboxIndex + 1)
      } else if (e.key === 'Escape') {
        setLightboxIndex(null)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxIndex, totalSlides])

  if (totalSlides === 0) {
    return (
      <section className="relative h-[70vh] min-h-[400px] w-full overflow-hidden bg-white sm:h-[100vh] sm:min-h-[600px]">
        <div className="flex h-full items-center justify-center">
          <Mountain className="h-24 w-24 text-text" aria-hidden="true" />
        </div>
      </section>
    );
  }

  return (
    <>
      <section
        className="group/slider relative h-[70vh] min-h-[400px] w-full overflow-hidden bg-black sm:h-[100vh] sm:min-h-[600px]"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-roledescription="carousel"
        aria-label={`${title} image gallery`}
      >
        {/* Shimmer placeholder while images load */}
        <div className="absolute inset-0 animate-pulse bg-gray-800" aria-hidden="true" />

        {/* Slides — only render active + adjacent to prevent all images loading at once */}
        <div className="relative h-full w-full">
          {images.map((image, index) => {
            const isActive = index === activeIndex
            const isAdjacent = Math.abs(index - activeIndex) === 1
            if (!isActive && !isAdjacent) return null
            return (
              <div
                key={index}
                className={cn(
                  'absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out',
                  isActive ? 'opacity-100' : 'opacity-0 pointer-events-none',
                )}
                aria-hidden={!isActive}
              >
                <Image
                  src={resolveMediaUrl(image.url)}
                  alt={image.alt || `${title} image ${index + 1}`}
                  fill
                  sizes="100vw"
                  className="object-cover"
                  priority={index === 0}
                />
              </div>
            )
          })}
        </div>

        {/* Gradient Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/60" />

        {/* Title + Breadcrumb Overlay (Bottom Left) */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 sm:pb-28 lg:px-8 lg:pb-32">
            {duration && (
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-yellow px-3 py-1 text-sm font-semibold text-white shadow-md sm:text-base">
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

        {/* Thumbnail Strip — 4 small horizontal thumbnails, click to open lightbox */}
        {totalSlides > 0 && (
          <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 flex gap-2 sm:bottom-8">
            {images.slice(0, 4).map((image, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`View image ${index + 1} in fullscreen`}
                className={cn(
                  'relative h-9 w-12 overflow-hidden rounded-md border-2 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-14 sm:w-20',
                  index === activeIndex
                    ? 'border-white shadow-md'
                    : 'border-white/40 opacity-70 hover:opacity-100 hover:border-white/80',
                )}
              >
                <Image
                  src={resolveMediaUrl(image.url)}
                  alt={image.alt || `${title} thumbnail ${index + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}

        {/* Slide Counter (top-right corner under share) */}
        {totalSlides > 1 && (
          <div className="absolute bottom-6 right-4 z-10 rounded-full bg-yellow px-3 py-1 text-xs font-semibold text-white shadow-md sm:bottom-8 sm:right-6 sm:text-sm">
            {activeIndex + 1} / {totalSlides}
          </div>
        )}

        {/* Open Lightbox button removed — thumbnails now handle fullscreen view */}
      </section>

      {/* Gallery Modal — opens when clicking a thumbnail */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 p-4"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-4 top-4 z-10 rounded-full bg-white/20 p-2.5 text-white transition-colors hover:bg-white/40"
            aria-label="Close gallery"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Previous arrow */}
          {lightboxIndex > 0 && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setLightboxIndex(lightboxIndex - 1); }}
              className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white transition-colors hover:bg-white/40"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          {/* Main image */}
          <div
            className="relative flex-1 w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={resolveMediaUrl(images[lightboxIndex].url)}
              alt={images[lightboxIndex].alt || `${title} image ${lightboxIndex + 1}`}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>

          {/* Next arrow */}
          {lightboxIndex < totalSlides - 1 && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setLightboxIndex(lightboxIndex + 1); }}
              className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white transition-colors hover:bg-white/40"
              aria-label="Next image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}

          {/* Thumbnail strip in modal */}
          <div className="mt-4 flex flex-wrap justify-center gap-2" onClick={(e) => e.stopPropagation()}>
            {images.map((image, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Go to image ${idx + 1}`}
                className={cn(
                  'relative h-9 w-12 overflow-hidden rounded-md border-2 transition-all sm:h-14 sm:w-20',
                  idx === lightboxIndex
                    ? 'border-white shadow-md'
                    : 'border-white/30 opacity-50 hover:opacity-90 hover:border-white/60',
                )}
              >
                <Image
                  src={resolveMediaUrl(image.url)}
                  alt={image.alt || `${title} thumbnail ${idx + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>

          {/* Counter */}
          <div className="mt-3 text-sm text-white/70">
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
    <section>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_35%]">
        <div>
          <h2 className="mb-3 text-xl font-bold text-navy md:text-2xl">
            Tour Overview
          </h2>
          <div
            className="prose prose-gray max-w-none text-gray-700 [&_p]:font-medium [&_p]:font-poppins [&_p]:text-base [&_p]:leading-relaxed [&_p]:text-gray-700 [&_p]:mt-3 first:[&_p]:mt-0"
            dangerouslySetInnerHTML={{ __html: tour.overview }}
          />
        </div>

        <aside className="h-fit rounded-xl border border-gray-200 bg-bg-faded p-4 sm:p-6 lg:sticky lg:top-24">
          <h3 className="mb-4 text-base font-bold text-navy sm:mb-5 sm:text-lg">Quick Info</h3>
          <dl className="space-y-4">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-yellow" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Duration</dt>
                <dd className="font-medium text-base text-navy">{formatDuration(tour.duration)}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <TrendingUp className="mt-0.5 h-5 w-5 shrink-0 text-yellow" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Trip Grade</dt>
                <dd className="font-medium text-base text-navy">{tour.tripGrade}</dd>
              </div>
            </div>
            {tour.maxAltitude && (
              <div className="flex items-start gap-3">
                <Mountain className="mt-0.5 h-5 w-5 shrink-0 text-yellow" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Max Altitude</dt>
                  <dd className="font-medium text-base text-navy">{tour.maxAltitude}</dd>
                </div>
              </div>
            )}
            {tour.routeInfo?.origin && (
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-yellow" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Starts</dt>
                  <dd className="font-medium text-base text-navy">{tour.routeInfo.origin}</dd>
                </div>
              </div>
            )}
            {tour.routeInfo?.destination && (
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-yellow" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Ends</dt>
                  <dd className="font-medium text-base text-navy">{tour.routeInfo.destination}</dd>
                </div>
              </div>
            )}
            {tour.groupSize && (
              <div className="flex items-start gap-3">
                <Users className="mt-0.5 h-5 w-5 shrink-0 text-yellow" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Group Size</dt>
                  <dd className="font-medium text-base text-navy">{tour.groupSize}</dd>
                </div>
              </div>
            )}
            {tour.bestSeason && (
              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-yellow" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">Best Time</dt>
                  <dd className="font-medium text-base text-navy">{tour.bestSeason}</dd>
                </div>
              </div>
            )}
          </dl>
        </aside>
      </div>
    </section>
  );
}

function BookingCardBody({ tour, onBookNow }: { tour: Trek; onBookNow: () => void }): JSX.Element {
  const whatsappNumber = '9779851074267';
  const formatPriceWithLabel = (price: Trek['price']) => {
    const base = formatPrice({ ...price, label: undefined });
    return `${base} /Person`;
  };
  return (
    <>
      <p className="font-medium text-xs text-gray-500">Starting From</p>
      {tour.discountPercent != null && tour.discountPercent > 0 ? (
        <div className="mt-1">
          <p className="text-xs text-gray-500 line-through font-medium sm:text-sm">
            {formatPriceWithLabel({ ...tour.price, amount: Math.round(tour.price.amount / (1 - tour.discountPercent / 100)) })}
          </p>
          <div className="flex items-baseline gap-2">
            <p className="text-base font-bold text-navy sm:text-lg">{formatPriceWithLabel(tour.price)}</p>
            <Badge variant="warning" size="sm">{tour.discountPercent}% OFF</Badge>
          </div>
        </div>
      ) : (
        <p className="mt-1 text-base font-bold text-navy sm:text-lg">{formatPriceWithLabel(tour.price)}</p>
      )}
      <Button
        variant="primary"
        size="sm"
        className="mt-2 w-full bg-[#d9991a] text-xs text-white hover:bg-[#b37a12] sm:mt-3 sm:text-sm"
        onClick={onBookNow}
      >
        Book This Tour
      </Button>
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 flex w-full flex-wrap items-center justify-center gap-1.5 rounded-lg border border-green-200 bg-green-50 py-1.5 text-center text-xs font-medium text-green-700 transition-colors hover:bg-green-100 sm:gap-2 sm:py-2 sm:text-sm"
      >
        <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        WhatsApp Us
      </a>
    </>
  );
}

function StickyBookingCard({
  tour,
  onBookNow,
  visible,
}: {
  tour: Trek;
  onBookNow: () => void;
  visible: boolean;
}): JSX.Element {
  return (
    <div
      className={cn(
        'fixed bottom-3 right-3 left-auto z-30 w-64 rounded-xl border-2 border-yellow bg-white p-3 shadow-lg sm:bottom-4 sm:right-4 sm:p-4',
        'transition-opacity duration-200',
        visible ? 'opacity-100' : 'pointer-events-none opacity-0',
      )}
      aria-hidden={!visible}
    >
      <BookingCardBody tour={tour} onBookNow={onBookNow} />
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
    <div className="relative w-full overflow-hidden rounded-xl bg-gradient-to-br from-text to-text p-6" role="img" aria-label={`Route map from ${origin} to ${destination}`}>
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
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-text">
            <TrendingUp className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Altitude Profile</p>
            <p className="text-sm font-bold text-navy">Max: {maxAltitude}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-medium text-xs text-gray-500">Day-by-day</p>
          <p className="text-sm font-bold text-navy">{points.length} stops</p>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        className="h-44 w-full"
        preserveAspectRatio="xMidYMid meet"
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
        <h2 className="mb-3 text-xl font-bold text-navy md:text-2xl">Highlights</h2>
        <ul className="space-y-2">
          {(tour.highlights ?? []).filter((h) => h && h.trim()).length > 0 ? (
            (tour.highlights ?? []).filter((h) => h && h.trim()).map((highlight, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-base font-medium leading-relaxed text-gray-700"
              >
                <span
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-yellow"
                  aria-hidden="true"
                />
                {highlight}
              </li>
            ))
          ) : (
            <li className="flex items-start gap-2 text-base font-medium leading-relaxed text-gray-500">
              No highlights available for this tour.
            </li>
          )}
        </ul>
      </div>

      {/* Route Map + Altitude Chart - moved out to render after Itinerary */}
    </>
  );
}

function CostDetailsContent({ tour }: { tour: Trek }): JSX.Element {
  const inclusions = (tour.inclusions ?? []).filter((i) => i && i.trim());
  const exclusions = (tour.exclusions ?? []).filter((i) => i && i.trim());
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div>
        <h2 className="mb-3 text-xl font-bold text-navy md:text-2xl">Price Includes</h2>
        {inclusions.length > 0 ? (
          <ul className="space-y-2">
            {inclusions.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-base font-medium leading-relaxed text-gray-700">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-green-200 bg-green-50">
                  <Check className="h-3 w-3 text-green-600" strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-base font-medium text-gray-500">No inclusions specified.</p>
        )}
      </div>
      <div>
        <h2 className="mb-3 text-xl font-bold text-navy md:text-2xl">Price Excludes</h2>
        {exclusions.length > 0 ? (
          <ul className="space-y-2">
            {exclusions.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-base font-medium leading-relaxed text-gray-700">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-red-200 bg-red-50">
                  <X className="h-3 w-3 text-red-600" strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-base font-medium text-gray-500">No exclusions specified.</p>
        )}
      </div>
    </div>
  );
}

function RouteMapContent({ tour }: { tour: Trek }): JSX.Element {
  const routeMapSrc = resolveMediaUrl(tour.routeMapImage) || resolveMediaUrl(tour.gallery[0]?.url) || '/placeholder-route.svg';
  return (
    <div>
      <h2 className="mb-3 text-xl font-bold text-navy md:text-2xl">
        Route Map
      </h2>
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow text-white">
          <MapIcon className="h-4 w-4" aria-hidden="true" />
        </div>
        <h3 className="text-base font-semibold text-gray-700">Route Overview</h3>
      </div>
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-gray-200 bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={routeMapSrc}
          alt={tour.gallery[0]?.alt || `${tour.title} route map`}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}

function FixDepartureContent({ tourTitle, fixDepartures }: { tourTitle: string; fixDepartures?: string[] }): JSX.Element {
  // Use the tour's actual fix departure dates
  const fixDates: string[] = fixDepartures && fixDepartures.length > 0 ? fixDepartures : [];

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    groupSize: '1',
    message: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const validateField = (field: string, value: string): string | undefined => {
    const trimmed = value.trim();
    switch (field) {
      case 'name':
        if (!trimmed) return 'Name is required';
        if (trimmed.length < 2) return 'Name must be at least 2 characters';
        if (!/^(?![\d\s]+$)[\p{L}\s\-'.]+$/u.test(trimmed)) return 'Name cannot contain numbers or special characters';
        return undefined;
      case 'email':
        if (!trimmed) return 'Email is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return 'Please enter a valid email';
        return undefined;
      case 'phone':
        if (!trimmed) return 'Phone number is required';
        if (trimmed.length < 7) return 'Phone must be at least 7 characters';
        if (!/^\+?[\d\s\-()]+$/.test(trimmed)) return 'Phone can only contain digits, +, -, spaces, and parentheses';
        return undefined;
      case 'country':
        if (!trimmed) return 'Country is required';
        if (trimmed.length < 2) return 'Country must be at least 2 characters';
        if (!/^(?![\d\s]+$)[\p{L}\s\-'.]+$/u.test(trimmed)) return 'Country cannot contain numbers';
        return undefined;
      default:
        return undefined;
    }
  };

  const handleFieldChange = (field: string, value: string): void => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    const error = validateField(field, value);
    setFormErrors((prev) => {
      const next = { ...prev };
      if (error) next[field] = error;
      else delete next[field];
      return next;
    });
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    ['name', 'email', 'phone', 'country'].forEach((field) => {
      const error = validateField(field, (formData as Record<string, string>)[field]);
      if (error) errs[field] = error;
    });
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const openBookingModal = (date: string): void => {
    setSelectedDate(date);
    setSubmitted(false);
    setSubmitError(null);
    setFormErrors({});
    setModalOpen(true);
  };

  const closeModal = (): void => {
    setModalOpen(false);
    setSubmitted(false);
    setSubmitError(null);
    setFormErrors({});
    setFormData({ name: '', email: '', phone: '', country: '', groupSize: '1', message: '' });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (!selectedDate) return;
    if (!validate()) return;
    setSubmitting(true);
    setSubmitError(null);

    try {
      const base = process.env.NEXT_PUBLIC_API_BASE_URL ?? '';
      const res = await fetch(`${base.replace(/\/$/, '')}/api/fix-departure`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          tourTitle,
          date: selectedDate,
          ...formData,
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message ?? 'Failed to submit booking. Please try again.');
      }

      setSubmitted(true);
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again or contact us directly.');
    } finally {
      setSubmitting(false);
    }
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
    <section>
      <h2 className="mb-6 text-xl font-bold text-navy md:text-2xl">
        Fix Departure
      </h2>
      {fixDates.length === 0 ? (
        <div className="rounded-lg border border-gray-200 bg-white p-6 text-center">
          <p className="text-gray-600">No fix departure dates available at the moment. Please contact us for custom dates.</p>
        </div>
      ) : (
      <div role="list" aria-label="Upcoming fix departure dates" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {fixDates.map((date) => {
          const d = new Date(date);
          const formatted = d.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          });
          return (
            <div
              key={date}
              role="listitem"
              className="flex items-center gap-3"
            >
              {/* Date badge */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-yellow text-sm font-bold text-white" aria-hidden="true">
                {d.toLocaleDateString('en-US', { day: '2-digit' })}
              </div>
              {/* Content */}
              <div className="min-w-0 flex-1 rounded-lg border border-gray-200 bg-white p-4 transition-all hover:border-yellow">
                <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-text" aria-hidden="true" />
                    <span className="text-sm font-semibold text-navy">{formatted}</span>
                  </div>
                  <Button
                    type="button"
                    onClick={() => openBookingModal(date)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-md bg-yellow px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow"
                  >
                    Book Fix Departure
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      )}

      {/* Booking Modal */}
      <Modal
        open={modalOpen}
        onOpenChange={(open) => !open && closeModal()}
        title="Book Fix Departure"
        size="xl"
        className="border border-yellow"
      >
        {submitted ? (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <CheckCircle2 className="h-12 w-12 text-green-600" />
            <p className="text-lg font-bold text-navy">Booking Request Received!</p>
            <p className="text-sm text-gray-600">
              Thank you, <strong>{formData.name}</strong>. We&apos;ll review your request for <strong>{tourTitle}</strong> on <strong>{selectedDate ? formatDate(selectedDate) : ''}</strong> and get back to you at <strong>{formData.email}</strong> within 24 hours.
            </p>
            <Button
              type="button"
              onClick={closeModal}
              className="mt-2 rounded-lg bg-yellow px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-yellow"
            >
              Close
            </Button>
          </div>
        ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Trip & Date Header */}
          <div className="rounded-lg border border-gray-300 bg-white p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-text">Trip</p>
            <p className="text-sm font-bold text-navy">{tourTitle}</p>
            {selectedDate && (
              <>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-text">
                  Departure Date
                </p>
                <p className="text-sm font-bold text-navy">{formatDate(selectedDate)}</p>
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
              onChange={(e) => handleFieldChange('name', e.target.value)}
              className={`w-full rounded-md border bg-white px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-text ${
                formErrors.name ? 'border-red-500' : 'border-[#9ca3af]'
              }`}
              placeholder="Enter your full name"
            />
            {formErrors.name && <p className="mt-1 text-xs text-red-500">{formErrors.name}</p>}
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
                onChange={(e) => handleFieldChange('email', e.target.value)}
                className={`w-full rounded-md border bg-white px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-text ${
                  formErrors.email ? 'border-red-500' : 'border-[#9ca3af]'
                }`}
                placeholder="you@example.com"
              />
              {formErrors.email && <p className="mt-1 text-xs text-red-500">{formErrors.email}</p>}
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
                onChange={(e) => handleFieldChange('phone', e.target.value)}
                className={`w-full rounded-md border bg-white px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-text ${
                  formErrors.phone ? 'border-red-500' : 'border-[#9ca3af]'
                }`}
                placeholder="9800000000"
              />
              {formErrors.phone && <p className="mt-1 text-xs text-red-500">{formErrors.phone}</p>}
            </div>
          </div>

          {/* Country & Group Size */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="booking-country" className="mb-1 block text-sm font-semibold text-gray-800">
                Country <span className="text-red-500">*</span>
              </label>
              <input
                id="booking-country"
                type="text"
                required
                value={formData.country}
                onChange={(e) => handleFieldChange('country', e.target.value)}
                className={`w-full rounded-md border bg-white px-3 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-text ${
                  formErrors.country ? 'border-red-500' : 'border-[#9ca3af]'
                }`}
                placeholder="Your country"
              />
              {formErrors.country && <p className="mt-1 text-xs text-red-500">{formErrors.country}</p>}
            </div>
            <div>
              <label htmlFor="booking-group" className="mb-1 block text-sm font-semibold text-gray-800">
                Group Size
              </label>
              <select
                id="booking-group"
                value={formData.groupSize}
                onChange={(e) => setFormData({ ...formData, groupSize: e.target.value })}
                className="w-full appearance-none rounded-md border border-[#9ca3af] bg-white pl-3 pr-9 py-2.5 text-sm text-gray-800 focus:border-gray-300 focus:outline-none focus:ring-2 focus:ring-text"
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
              className="w-full rounded-md border border-[#9ca3af] bg-white px-3 py-2.5 text-sm text-gray-800 focus:border-gray-300 focus:outline-none focus:ring-2 focus:ring-text"
              placeholder="Any dietary needs, accessibility requirements, or questions?"
            />
          </div>

          {submitError && (
            <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{submitError}</p>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col-reverse gap-2 border-t border-gray-300 pt-4 sm:flex-row sm:justify-end">
            <Button
              type="button"
              onClick={closeModal}
              disabled={submitting}
              className="rounded-lg border border-[#9ca3af] bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-yellow px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-yellow disabled:opacity-50"
            >
              {submitting ? 'Submitting…' : 'Book Fix Departure'}
            </Button>
          </div>
        </form>
        )}
      </Modal>
    </section>
  );
}

function AltitudeChartContent({ tour }: { tour: Trek }): JSX.Element {
  const altitudeChartSrc = resolveMediaUrl(tour.altitudeChartImage) || resolveMediaUrl(tour.gallery[1]?.url) || '/placeholder-altitude.svg';
  return (
    <div>
      <h2 className="mb-3 text-xl font-bold text-navy md:text-2xl">
        Altitude Chart
      </h2>
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow text-white">
          <TrendingUp className="h-4 w-4" aria-hidden="true" />
        </div>
        <h3 className="text-base font-semibold text-gray-700">
          Maximum Altitude: {tour.maxAltitude}
        </h3>
      </div>
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-gray-200 bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={altitudeChartSrc}
          alt={`${tour.title} altitude profile`}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

/**
 * Tour detail page component.
 *
 * @example
 * <TourDetail tour={tour} />
 */
export function TourDetail({ tour, className }: TourDetailProps): JSX.Element {
  const router = useRouter();
  const pathname = usePathname();
  const bottomBookingRef = useRef<HTMLDivElement | null>(null);
  const [stickyVisible, setStickyVisible] = useState(true);

  // Reset scroll to top on every navigation (URL change) so the page starts
  // at the top instead of inheriting the previous page's scroll offset.
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname]);

  // Hide the floating sticky card once the bottom (in-page) booking section
  // OR the global footer is on screen, so the two never overlap and the
  // floating card never bleeds into the footer on mobile.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const bookingNode = bottomBookingRef.current;
    const footerNode = document.querySelector<HTMLElement>(
      '[aria-label="Showcase footer"]',
    );
    const targets = [bookingNode, footerNode].filter(
      (n): n is HTMLElement => n !== null,
    );
    if (targets.length === 0) return;

    const intersecting = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) intersecting.add(entry.target);
          else intersecting.delete(entry.target);
        }
        setStickyVisible(intersecting.size === 0);
      },
      // Extend the root upward and downward so the sticky card fades out a
      // little *before* the user can see the bottom of the booking section /
      // start of the footer (and a little *after* the booking section scrolls
      // off the top), preventing any visible flash on mobile.
      { threshold: 0, rootMargin: '120px 0px 120px 0px' },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  const handleBookNow = useCallback((): void => {
    router.push(`/booking?tourId=${encodeURIComponent(tour.slug)}&type=${encodeURIComponent(tour.category)}`);
  }, [router, tour.slug, tour.category]);

  return (
    <article className={cn('min-h-screen bg-gray-50', className)}>
      {/* Top Section: Full-Width 100vh Image Slider */}
      <HeroBanner images={tour.gallery} title={tour.title} duration={tour.duration} />

      {/* Main Content - Upper Section */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <main className="space-y-6">
          <OverviewQuickInfoSection tour={tour} />
          <TourDetailsContent tour={tour} />
        </main>
      </div>

      {/* Full-width Itinerary Section - lazy loaded with skeleton */}
      <section className="bg-[#F5F5F5] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<ItinerarySkeleton />}>
            <ItineraryLazy days={tour.itinerary} />
          </Suspense>
        </div>
      </section>

      {/* Full-width Cost Details Section */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CostDetailsContent tour={tour} />
        </div>
      </section>

      {/* Full-width Fix Departure Section */}
      <section className="bg-[#F5F5F5] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FixDepartureContent tourTitle={tour.title} fixDepartures={tour.departureInfo?.fixDepartures} />
        </div>
      </section>

      {/* Full-width Route Map + Altitude Chart Section */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <RouteMapContent tour={tour} />
          <AltitudeChartContent tour={tour} />
        </div>
      </section>

      {/* Main Content - Lower Section - FAQ lazy loaded with skeleton */}
      <section className="bg-bg-faded py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <main>
            <Suspense fallback={<FAQSkeleton />}>
              <FAQLazy faqs={tour.faqs} />
            </Suspense>
          </main>
        </div>
      </section>

      {/* In-page booking section - replaces the floating card when in view */}
      <section className="bg-white py-10 sm:py-14" ref={bottomBookingRef}>
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="w-full md:w-1/2">
            <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">
              Book This Tour
            </h2>
            <p className="mt-3 text-sm font-medium text-gray-600 sm:text-base">
              Ready to experience {tour.title}? Lock in your dates, choose your
              group size, and our team will handle every detail.
            </p>
            <p className="mt-2 text-sm font-medium text-gray-600 sm:text-base">
              Have a question? Feel free to contact us
            </p>
            <div className="mt-5">
              <Link
                href={Routes.CONTACT}
                className="inline-flex items-center gap-2 rounded-full border-2 border-navy bg-white px-5 py-2 text-xs font-semibold text-navy transition-colors hover:bg-navy hover:text-white sm:text-sm"
              >
                Contact Us
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Link>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <div className="w-full rounded-xl border-2 border-yellow bg-white p-5 shadow-md sm:p-6">
              <BookingCardBody tour={tour} onBookNow={handleBookNow} />
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Booking Card - Bottom Right (hidden once the in-page section is visible) */}
      <StickyBookingCard
        tour={tour}
        onBookNow={handleBookNow}
        visible={stickyVisible}
      />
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
    <div className={cn('min-h-screen bg-gray-50', className)} aria-busy="true" aria-live="polite">
      <Skeleton variant="rectangular" className="h-[70vh] min-h-[400px] w-full sm:h-[100vh] sm:min-h-[600px] rounded-none" />
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <SkeletonText lines={2} />
        <SkeletonText lines={6} />
      </div>
    </div>
  );
}

TourDetailSkeleton.displayName = 'TourDetailSkeleton';

/** Skeleton for the Itinerary section (shown while lazy chunk loads). */
function ItinerarySkeleton(): JSX.Element {
  return (
    <div className="space-y-4" aria-busy="true" aria-hidden="true">
      <Skeleton variant="text" className="h-7 w-48" />
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-start gap-4">
            <Skeleton variant="circular" height="2.5rem" />
            <div className="flex-1 space-y-2">
              <Skeleton variant="text" className="h-5 w-1/3" />
              <SkeletonText lines={2} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Skeleton for the FAQ section (shown while lazy chunk loads). */
function FAQSkeleton(): JSX.Element {
  return (
    <div className="space-y-3" aria-busy="true" aria-hidden="true">
      <Skeleton variant="text" className="h-7 w-40" />
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton key={i} variant="rectangular" className="h-14 w-full" />
      ))}
    </div>
  );
}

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
