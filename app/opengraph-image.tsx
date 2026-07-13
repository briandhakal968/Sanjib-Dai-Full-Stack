/**
 * --------------------------------------------------------------------------
 * File Name: opengraph-image.tsx
 * Description: Dynamic Open Graph image generator for Yakspirit Adventures.
 *              Uses Next.js ImageResponse to render a branded social card
 *              with the site name, tagline, and a Himalayan gradient.
 * Author: AI Generated
 * Project: Yakspirit Adventures - Nepal Travel Platform
 * --------------------------------------------------------------------------
 */

import { ImageResponse } from 'next/og';
import { siteConfig } from '@/config/site';

/** Alt text for the generated Open Graph image */
export const alt = `${siteConfig.name} - ${siteConfig.tagline}`;

/** Dimensions of the generated Open Graph image */
export const size = {
  width: 1200,
  height: 630,
} as const;

/** MIME type of the generated image */
export const contentType = 'image/png';

/**
 * Generates the dynamic Open Graph image for the website.
 *
 * Renders a branded card with a gradient background, the Yakspirit Adventures name,
 * tagline, and a decorative mountain motif.
 *
 * @returns ImageResponse containing the generated PNG
 */
export default function Image(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
          padding: 60,
          position: 'relative',
        }}
      >
        {/* Decorative mountain silhouette */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '35%',
            background: 'linear-gradient(180deg, transparent 0%, rgba(251, 191, 36, 0.15) 100%)',
            clipPath: 'polygon(0% 100%, 15% 60%, 30% 85%, 45% 45%, 60% 75%, 75% 35%, 100% 80%, 100% 100%)',
          }}
        />

        {/* Brand name */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: '50%',
              background: '#fbbf24',
            }}
          />
          <h1
            style={{
              fontSize: 84,
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '-0.025em',
            }}
          >
            {siteConfig.name}
          </h1>
        </div>

        {/* Tagline */}
        <p
          style={{
            marginTop: 24,
            fontSize: 36,
            color: '#fbbf24',
            fontWeight: 500,
            zIndex: 1,
          }}
        >
          {siteConfig.tagline}
        </p>

        {/* Subtitle */}
        <p
          style={{
            marginTop: 16,
            fontSize: 24,
            color: '#cbd5e1',
            maxWidth: 900,
            textAlign: 'center',
            lineHeight: 1.4,
            zIndex: 1,
          }}
        >
          Premium Trekkings and seat sharing flights
          across Nepal.
        </p>
      </div>
    ),
    {
      ...size,
    }
  );
}
