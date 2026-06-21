import { type JSX } from 'react';
import { TourDetail } from '@/components/features/trekking/tour-detail/tour-detail';
import type { Trek } from '@/types/trek';
import type { PeakClimbingPackage } from '@/app/peak-climbing/page';

export interface PeakClimbingDetailProps {
  pkg: PeakClimbingPackage;
}

/**
 * Renders the full peak-climbing package detail by adapting the
 * shared TourDetail component (built for `Trek` data).
 */
export function PeakClimbingDetail({ pkg }: PeakClimbingDetailProps): JSX.Element {
  const trek: Trek = {
    id: pkg.id,
    title: pkg.title,
    slug: pkg.slug,
    overview: pkg.fullDescription,
    highlights: pkg.highlights,
    itinerary: pkg.itinerary,
    inclusions: pkg.inclusions,
    exclusions: pkg.exclusions,
    gallery: [{ type: 'image', url: pkg.image, alt: pkg.title }],
    video: undefined,
    faqs: pkg.faqs,
    essentialInfo: pkg.essentialInfo,
    essentialInfoNote: undefined,
    routeInfo: pkg.routeInfo,
    duration: { value: pkg.durationDays, unit: 'days' },
    departureInfo: pkg.departureInfo,
    price: { amount: pkg.priceUsd, currency: 'USD', label: 'per person' },
    discountPercent: 0,
    maxAltitude: pkg.maxAltitude,
    bestSeason: pkg.bestSeason,
    groupSize: pkg.groupSize,
    region: pkg.region,
    isPopular: false,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  return (
    <div className="bg-gray-50">
      <TourDetail tour={trek} />
    </div>
  );
}
