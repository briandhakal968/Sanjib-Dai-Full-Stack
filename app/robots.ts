/**
 * --------------------------------------------------------------------------
 * File Name: robots.ts
 * Description: Dynamic robots.txt generator for Yakspirit Adventures.
 *              Allows all crawlers and points to the sitemap.xml.
 * Author: AI Generated
 * Project: Yakspirit Adventures - Nepal Travel Platform
 * --------------------------------------------------------------------------
 */

import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

/**
 * Generates the robots.txt rules for the Yakspirit Adventures website.
 *
 * Allows all user agents to crawl all public pages and references the
 * generated sitemap.xml file.
 *
 * @returns Robots configuration object for Next.js
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/admin',
        '/manage-your-admin',
        '/api',
        '/_next',
      ],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
