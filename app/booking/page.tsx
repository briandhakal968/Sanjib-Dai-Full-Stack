/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Booking page for Yakspirit Adventures. Server Component that loads
 *              the selected tour from the backend and renders the guest
 *              booking form.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

import type { JSX } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { placeholderImages } from '@/config/demo-images';
import { BookingForm } from './booking-form';
import { serverApiGet } from '@/lib/utils';
import type { ApiResponse } from '@/types/common';
import type { Trek } from '@/types/trek';

export const metadata: Metadata = {
  title: 'Book Your Tour | Yakspirit Adventures',
  description: 'Complete your tour booking with Yakspirit Adventures.',
};

/**
 * Fetches the tour selected for booking.
 *
 * @param id - The tour slug.
 * @returns The resolved Trek or null.
 */
async function fetchTour(id: string): Promise<Trek | null> {
  try {
    const response = await serverApiGet<ApiResponse<Trek>>(`/api/tours/${id}`);
    if (response?.success && response.data) {
      return response.data;
    }
  } catch {
    // Return null when the API is unavailable.
  }

  return null;
}
  } catch {
    // Return null when the API is unavailable.
  }

  return null;
}

/**
 * Booking page route handler.
 *
 * @param props - React props including URL search params.
 * @returns The booking page element.
 */
export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<JSX.Element> {
  const params = await searchParams;
  const tourId = typeof params.tourId === 'string' ? params.tourId : '';

  if (!tourId) {
    notFound();
  }

  const tour = await fetchTour(tourId);

  if (!tour) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <TrekkingStyleHero
        title="Book Your Tour"
        backgroundImage={tour.gallery[0]?.url ?? placeholderImages.tour}
      />

      <section className="px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <BookingForm tour={tour} />
        </div>
      </section>
    </main>
  );
}
