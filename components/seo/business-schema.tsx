/**
 * Organization/Business schema component
 * @module Components/SEO/BusinessSchema
 * @description Injects Organization JSON-LD structured data with
 * business name, logo, contact info, address, and social profiles.
 * Uses site config for automatic population.
 */

import { type ReactNode } from 'react';
import { siteConfig } from '@/config/site';
import { SchemaMarkup } from './schema-markup';

export interface BusinessSchemaProps {
  /** @description Override organization name (default: siteConfig.name) */
  name?: string;
  /** @description Override URL (default: siteConfig.url) */
  url?: string;
  /** @description Override logo URL (default: siteConfig.logo) */
  logo?: string;
  /** @description Override description (default: siteConfig.description) */
  description?: string;
  /** @description Override social links (default: siteConfig.socialLinks) */
  sameAs?: string[];
}

/**
 * Injects Organization JSON-LD structured data for rich search results.
 * Automatically reads from siteConfig but allows overrides via props.
 *
 * Outputs the following Schema.org properties:
 * - name, url, logo, description
 * - PostalAddress (street, city, region, country, zip)
 * - ContactPoint (phone, email)
 * - sameAs (social media profiles)
 *
 * @example
 * // Default usage (reads from siteConfig)
 * <BusinessSchema />
 *
 * @example
 * // With overrides
 * <BusinessSchema name="My Business" sameAs={['https://twitter.com/mybiz']} />
 */
export function BusinessSchema({
  name = siteConfig.name,
  url = siteConfig.url,
  logo = siteConfig.logo,
  description = siteConfig.description,
  sameAs = Object.values(siteConfig.socialLinks).filter(Boolean) as string[],
}: BusinessSchemaProps): ReactNode {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name,
    url,
    logo,
    description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      addressCountry: siteConfig.address.country,
      postalCode: siteConfig.address.zipCode,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.contactInfo.phone,
      email: siteConfig.contactInfo.email,
      contactType: 'customer service',
      availableLanguage: siteConfig.languages,
    },
    sameAs,
  };

  return <SchemaMarkup schema={organizationSchema} />;
}
