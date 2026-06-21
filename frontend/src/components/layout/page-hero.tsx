/**
 * --------------------------------------------------------------------------
 * File Name: page-hero.tsx
 * Description: Reusable page hero banner for marketing/content pages.
 *              Displays a background image, gradient overlay, title,
 *              subtitle, and optional call-to-action button.
 * Author: AI Generated
 * Project: Yakspirit Adventures - Nepal Travel Platform
 * --------------------------------------------------------------------------
 */

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import type { PageHero as PageHeroConfig } from '@/config/pages';

/** Props for the page hero banner component */
interface PageHeroProps {
  /** Page hero configuration object */
  hero: PageHeroConfig;
  /** Vertical padding size */
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'py-20',
  md: 'py-28',
  lg: 'py-36',
} as const;

/**
 * Renders a full-width page hero banner with a gradient overlay.
 *
 * @param hero - Hero configuration from pageConfigs
 * @param size - Vertical padding size (default: 'md')
 * @returns The page hero banner element
 */
export function PageHero({ hero, size = 'md' }: PageHeroProps) {
  return (
    <section
      className={`relative flex items-center justify-center overflow-hidden ${sizeClasses[size]}`}
    >
      {/* Background image */}
      {hero.backgroundImage && (
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${hero.backgroundImage})` }}
        />
      )}

      {/* Gradient overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900/90 to-navy-900/70" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-900/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {hero.title}
        </h1>
        {hero.subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-200 sm:text-lg">
            {hero.subtitle}
          </p>
        )}
        {hero.ctaLabel && hero.ctaHref && (
          <div className="mt-8">
            <Button
              variant="primary"
              size="lg"
              className="bg-gold-500 text-navy-900 hover:bg-gold-400 font-semibold shadow-lg"
              asChild
            >
              <Link href={hero.ctaHref}>{hero.ctaLabel}</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
