/**
 * --------------------------------------------------------------------------
 * File Name: service-page.tsx
 * Description: Reusable marketing page layout for individual Yakspirit Adventures
 *              service offerings. Renders a hero banner, overview text, feature
 *              grid, and a contact CTA.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

import { type JSX } from 'react';
import Link from 'next/link';
import { CheckCircle, Phone, Mail, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { siteConfig } from '@/config/site';
import type { PageHero as PageHeroConfig } from '@/config/pages';

/** Single feature block for a service page */
export interface ServiceFeature {
  /** Feature heading */
  title: string;
  /** Short description of the feature */
  description: string;
}

/** Props for the reusable service page layout */
export interface ServicePageProps {
  /** Hero banner configuration */
  hero: PageHeroConfig;
  /** Long-form service description */
  description: string;
  /** List of key features/capabilities */
  features: ServiceFeature[];
  /** Primary CTA button label */
  ctaLabel?: string;
  /** Primary CTA button destination */
  ctaHref?: string;
}

/**
 * Renders a consistent marketing page for a Yakspirit Adventures service.
 *
 * @example
 * <ServicePage
 *   hero={pageConfigs.heliCharter.hero}
 *   description="..."
 *   features={[...]}
 *   ctaLabel="Request a Quote"
 *   ctaHref="/contact"
 * />
 */
export function ServicePage({
  hero,
  description,
  features,
  ctaLabel,
  ctaHref,
}: ServicePageProps): JSX.Element {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <section className="relative flex min-h-[65vh] items-end justify-start overflow-hidden">
        {hero.backgroundImage && (
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${hero.backgroundImage})` }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent" />
        <div className="relative z-10 px-4 pb-12 sm:px-6 lg:px-8">
          <div className="inline-flex flex-col">
            <h1 className="text-[36px] font-bold tracking-tight text-white lg:text-[42px]">
              {hero.title}
            </h1>
            <div className="mt-3 h-1 w-[50%] origin-left animate-grow bg-gold-400" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
          {/* Main content */}
          <main className="space-y-10">
            <div className="prose prose-lg max-w-none text-gray-600">
              <p className="leading-relaxed">{description}</p>
            </div>

            {/* Features */}
            <div>
              <h2 className="mb-6 text-2xl font-bold text-navy-900">
                What you can expect
              </h2>
              <div className="grid gap-6 sm:grid-cols-2">
                {features.map((feature) => (
                  <Card key={feature.title} variant="default" className="h-full">
                    <CardContent className="flex h-full gap-4 p-5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-600">
                        <CheckCircle className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="mb-1 font-semibold text-gray-900">
                          {feature.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-gray-600">
                          {feature.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            {ctaLabel && ctaHref && (
              <div className="rounded-xl bg-navy-900 p-8 text-center text-white">
                <h2 className="mb-3 text-2xl font-bold">
                  Ready to arrange your charter?
                </h2>
                <p className="mx-auto mb-6 max-w-xl text-gray-200">
                  Our operations team is available around the clock to discuss your
                  requirements and provide a tailored quote.
                </p>
                <Button
                  variant="primary"
                  size="lg"
                  className="bg-gold-500 text-navy-900 hover:bg-gold-400"
                  asChild
                >
                  <Link href={ctaHref}>{ctaLabel}</Link>
                </Button>
              </div>
            )}
          </main>

          {/* Sidebar */}
          <aside className="space-y-6">
            <Card variant="default" className="border-navy-100">
              <CardContent className="p-5">
                <h3 className="mb-4 text-lg font-semibold text-navy-900">
                  Contact Operations
                </h3>
                <ul className="space-y-4">
                  <li>
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="flex items-center gap-3 text-sm text-gray-600 transition-colors hover:text-navy-700"
                    >
                      <Phone className="h-4 w-4 text-navy-600" aria-hidden="true" />
                      {siteConfig.phone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="flex items-center gap-3 text-sm text-gray-600 transition-colors hover:text-navy-700"
                    >
                      <Mail className="h-4 w-4 text-navy-600" aria-hidden="true" />
                      {siteConfig.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-navy-600" aria-hidden="true" />
                    <span>{siteConfig.businessHours}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card variant="default">
              <CardContent className="p-5">
                <h3 className="mb-2 text-lg font-semibold text-navy-900">
                  Why Yakspirit Adventures?
                </h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-600" aria-hidden="true" />
                    Experienced Himalayan pilots
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-600" aria-hidden="true" />
                    Licensed air operator
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-600" aria-hidden="true" />
                    24/7 operations desk
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-600" aria-hidden="true" />
                    Full permit handling
                  </li>
                </ul>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>
    </div>
  );
}

ServicePage.displayName = 'ServicePage';
