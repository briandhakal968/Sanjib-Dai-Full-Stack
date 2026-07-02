/**
 * --------------------------------------------------------------------------
 * File Name: layout.tsx
 * Description: Root layout for the Nepal travel transportation platform.
 *              Configures global metadata, fonts, providers, analytics,
 *              and structured data injection.
 * Author: AI Generated
 * Project: Nepal Transportation Platform
 * --------------------------------------------------------------------------
 */

import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import { CombinedProviders } from '@/providers';
import { BusinessSchema } from '@/components/seo/business-schema';
import { GlobalNavigation } from '@/components/layout/global-navigation/global-navigation';
import { FloatingWhatsApp } from '@/components/ui/floating-whatsapp';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';

/**
 * Primary sans-serif font for the application.
 * Poppins is used everywhere across the website.
 * Uses next/font for automatic optimization and loading.
 */
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
});

/**
 * Global metadata configuration for the application.
 * Provides defaults for SEO, Open Graph, Twitter cards, and canonical URLs.
 */
export const metadata: Metadata = {
  title: {
    default: DEFAULT_SEO.title,
    template: '%s | Yakspirit Adventures',
  },
  description: DEFAULT_SEO.description,
  keywords: DEFAULT_SEO.keywords,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    title: DEFAULT_SEO.title,
    description: DEFAULT_SEO.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: DEFAULT_SEO.ogImage ?? '',
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_SEO.title,
    description: DEFAULT_SEO.description,
    images: [DEFAULT_SEO.ogImage ?? ''],
  },
  robots: {
    index: !DEFAULT_SEO.noIndex,
    follow: !DEFAULT_SEO.noIndex,
    googleBot: {
      index: !DEFAULT_SEO.noIndex,
      follow: !DEFAULT_SEO.noIndex,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

/**
 * Root layout wrapping every page in the application.
 *
 * @param children - The page content rendered inside the layout.
 * @returns The root HTML structure with global providers and SEO scripts.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <BusinessSchema />
        <link
          rel="preload"
          href={`${process.env.NEXT_PUBLIC_API_BASE_URL}/storage/media/images/original-frontend-image.webp`}
          as="image"
          fetchPriority="high"
        />
      </head>
      <body className="min-h-full flex flex-col font-poppins overflow-x-hidden">
        <CombinedProviders>
          <GlobalNavigation>{children}</GlobalNavigation>
          <FloatingWhatsApp />
        </CombinedProviders>
      </body>
    </html>
  );
}
