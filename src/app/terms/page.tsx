/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Terms of Service page for Yakspirit Adventures.
 *              Server Component that displays the platform terms and conditions
 *              in clearly divided sections.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

import type { JSX } from 'react';
import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { heroImages, placeholderImages } from '@/config/demo-images';
import { Routes } from '@/constants/routes';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { cn } from '@/lib/cn';
import { getPageBanner, resolveBannerUrl } from '@/lib/cms';
import { FileText } from 'lucide-react';

/**
 * Generates SEO metadata for the terms of service page.
 *
 * @returns Next.js Metadata object for the /terms route.
 */
export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Terms of Service | Yakspirit Adventures',
    description:
      'Review the Yakspirit Adventures terms of service that govern the use of our travel booking platform.',
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: `${siteConfig.url}${Routes.TERMS_OF_SERVICE}`,
    },
  };
}

/** Terms of service sections. */
const SECTIONS = [
  {
    title: 'Acceptance of Terms',
    content:
      'By accessing or using the Yakspirit Adventures platform, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree, please do not use our services.',
  },
  {
    title: 'Use of Services',
    content:
      'Yakspirit Adventures provides an online marketplace for Trekkings, seat sharing flights, and charter services in Nepal. You must provide accurate information and use the platform only for lawful purposes.',
  },
  {
    title: 'Bookings and Payments',
    content:
      'All bookings are subject to availability and confirmation. Prices are listed in Nepalese Rupees unless otherwise stated. Payment terms, cancellation policies, and refund eligibility are provided at the time of booking.',
  },
  {
    title: 'Cancellations and Refunds',
    content:
      'Cancellation and refund policies vary by service provider and booking type. Please review the specific policy shown during checkout. Yakspirit Adventures will facilitate refunds according to the applicable provider policy.',
  },
  {
    title: 'Limitation of Liability',
    content:
      'Yakspirit Adventures acts as an intermediary between travelers and service providers. We are not liable for delays, cancellations, accidents, or losses caused by third-party operators, weather, or force majeure events.',
  },
  {
    title: 'User Conduct',
    content:
      'Users agree not to misuse the platform, submit false information, harass staff or partners, or attempt to circumvent security measures. Violation may result in account termination and legal action.',
  },
  {
    title: 'Changes to Terms',
    content:
      'We may revise these terms at any time. Continued use of the platform after changes constitutes acceptance of the updated terms.',
  },
];

/**
 * Terms of Service page.
 *
 * @returns The rendered terms of service page.
 */
export default async function TermsPage(): Promise<JSX.Element> {
  const { banner } = await getPageBanner('terms');
  const heroImage = resolveBannerUrl(banner, heroImages.terms ?? placeholderImages.tour);

  return (
    <main className="min-h-screen">
      <TrekkingStyleHero
        title="Terms of Service"
        backgroundImage={heroImage}
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-text">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="font-medium text-sm text-gray-500">Last Updated: June 16, 2026</p>
          </div>

          <div className="space-y-10">
            {SECTIONS.map((section, index) => (
              <div
                key={section.title}
                className={cn(
                  'rounded-xl border border-gray-200 bg-white p-6 shadow-sm',
                  index === 0 && 'border-yellow bg-yellow/30',
                )}
              >
                <h2 className="mb-3 text-lg font-semibold text-gray-900">{section.title}</h2>
                <p className="font-medium text-sm leading-relaxed text-gray-600">{section.content}</p>
              </div>
            ))}
          </div>

          <p className="font-medium mt-12 text-center text-xs text-gray-500">
            For questions about these Terms of Service, contact us at{' '}
            <a href={`mailto:${siteConfig.email}`} className="text-yellow hover:underline">
              {siteConfig.email}
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
