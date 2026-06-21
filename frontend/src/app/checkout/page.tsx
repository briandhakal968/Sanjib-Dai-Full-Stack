/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Checkout page for Yakspirit Adventures. Server Component that loads
 *              the selected tour from the backend and renders the guest
 *              checkout form.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

import type { JSX } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { trekService } from '@/services/endpoints/trekking';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { placeholderImages } from '@/config/demo-images';
import { CheckoutForm } from './checkout-form';
import type { Trek } from '@/types/trek';

/** Render dynamically so the checkout always fetches fresh tour data. */
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Checkout | Yakspirit Adventures',
  description: 'Complete your Trekking booking with Yakspirit Adventures.',
};

/**
 * Fetches the tour selected for checkout.
 *
 * @param id - The tour external id.
 * @returns The resolved Trekking or null.
 */
async function fetchTour(id: string): Promise<Trek | null> {
  try {
    const response = await trekService.getBySlug(id);
    if (response.success && response.data) {
      return response.data;
    }
  } catch {
    // Return null when the API is unavailable.
  }

  return null;
}

/**
 * Checkout page route handler.
 *
 * @param props - React props including URL search params.
 * @returns The checkout page element.
 */
export default async function CheckoutPage({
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
        title="Checkout"
        backgroundImage={tour.gallery[0]?.url ?? placeholderImages.tour}
      />

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <CheckoutForm tour={tour} />
        </div>
      </section>
    </main>
  );
}
