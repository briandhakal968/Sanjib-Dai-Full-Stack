/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Booking success page shown after a checkout is completed.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

import type { JSX } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Routes } from '@/constants/routes';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Booking Confirmed | Yakspirit Adventures',
  description: 'Your booking request has been received.',
};

/**
 * Booking success page.
 *
 * @returns The success page element.
 */
export default function CheckoutSuccessPage(): JSX.Element {
  return (
    <main className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-12">
      <div className="max-w-md rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
        <CheckCircle className="mx-auto h-12 w-12 text-green-600" aria-hidden="true" />
        <h1 className="mt-4 text-2xl font-bold text-navy">Booking Received</h1>
        <p className="font-medium mt-2 text-sm text-gray-600">
          Thank you for your booking request. Our team will review it and contact you shortly to confirm
          availability and payment.
        </p>
        <div className="mt-6 flex flex-col gap-2">
          <Button asChild variant="primary" className="w-full">
            <Link href={Routes.TREKKING}>Browse More Tours</Link>
          </Button>
          <Button asChild variant="outline" className="w-full">
            <Link href={Routes.HOME}>Return Home</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
