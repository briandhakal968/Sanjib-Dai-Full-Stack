/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Privacy Policy page for Yakspirit Adventures.
 *              Server Component that displays the platform privacy policy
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
import { Shield } from 'lucide-react';

/**
 * Generates SEO metadata for the privacy policy page.
 *
 * @returns Next.js Metadata object for the /privacy route.
 */
export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Privacy Policy | Yakspirit Adventures',
    description:
      'Read the Yakspirit Adventures privacy policy to learn how we collect, use, and protect your personal information.',
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: `${siteConfig.url}${Routes.PRIVACY_POLICY}`,
    },
  };
}

/** Privacy policy sections. */
const SECTIONS = [
  {
    title: 'Information We Collect',
    content:
      'We collect personal information that you provide when booking tours or charters, including your name, contact details, passport information, and payment details. We also collect technical data such as IP addresses and browser information to improve our services.',
  },
  {
    title: 'How We Use Your Information',
    content:
      'Your information is used to process bookings, communicate trip details, provide customer support, and comply with legal obligations. We may also use aggregated data to improve our website and offerings.',
  },
  {
    title: 'Information Sharing',
    content:
      'We do not sell your personal information. We share data only with trusted partners such as airlines, helicopter operators, and payment processors when necessary to fulfill your booking.',
  },
  {
    title: 'Data Security',
    content:
      'We implement industry-standard security measures to protect your data from unauthorized access, alteration, or disclosure. However, no online service can guarantee absolute security.',
  },
  {
    title: 'Cookies and Tracking',
    content:
      'Our website uses cookies to enhance user experience and analyze traffic. You can control cookie preferences through your browser settings.',
  },
  {
    title: 'Your Rights',
    content:
      'You have the right to access, correct, or delete your personal information. To exercise these rights, please contact us using the information on our Contact page.',
  },
  {
    title: 'Changes to This Policy',
    content:
      'We may update this privacy policy from time to time. Any changes will be posted on this page with an updated effective date.',
  },
];

/**
 * Privacy policy page.
 *
 * @returns The rendered privacy policy page.
 */
export default async function PrivacyPage(): Promise<JSX.Element> {
  const { banner } = await getPageBanner('privacy');
  const heroImage = resolveBannerUrl(banner, heroImages.privacy ?? placeholderImages.tour);

  return (
    <main className="min-h-screen">
      <TrekkingStyleHero
        title="Privacy Policy"
        backgroundImage={heroImage}
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-text">
              <Shield className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="font-medium text-sm text-gray-500">Effective Date: June 16, 2026</p>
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
            If you have any questions about this Privacy Policy, please contact us at{' '}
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
