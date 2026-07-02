import { type JSX } from 'react';
import { TourDetail } from '@/components/features/trekking/tour-detail/tour-detail';
import type { Trek } from '@/types/trek';
import type { PeakClimbingPackage } from '@/data/peak-climbing-data';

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
    gallery: [2, 3, 4, 5, 6, 1].map((n) => ({
      type: 'image' as const,
      url: `/storage/media/images/${n}.jpeg`,
      alt: `${pkg.title} - Image ${n}`,
    })),
    video: undefined,
    faqs: pkg.faqs,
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
    category: 'peak-climbing',
    status: 'active',
    tripGrade: 'Moderate',
    country: 'Nepal',
    activities: 'Peak Climbing',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  return (
    <div className="bg-gray-50">
      <TourDetail tour={trek} />
    </div>
  );
}
