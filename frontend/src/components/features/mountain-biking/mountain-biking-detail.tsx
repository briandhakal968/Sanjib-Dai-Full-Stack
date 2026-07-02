import { type JSX } from 'react';
import { TourDetail } from '@/components/features/trekking/tour-detail/tour-detail';
import type { Trek } from '@/types/trek';
import type { MountainBikingPackage } from '@/data/mountain-biking-data';

export interface MountainBikingDetailProps {
  pkg: MountainBikingPackage;
}

export function MountainBikingDetail({ pkg }: MountainBikingDetailProps): JSX.Element {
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
    category: 'mountain-biking',
    status: 'active',
    tripGrade: 'Moderate',
    country: 'Nepal',
    activities: 'Mountain Biking',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  return (
    <div className="bg-gray-50">
      <TourDetail tour={trek} />
    </div>
  );
}
