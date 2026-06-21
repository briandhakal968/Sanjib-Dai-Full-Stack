import type { JSX } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { siteConfig } from '@/config/site';
import { PeakClimbingDetail } from '@/components/features/peak-climbing/peak-climbing-detail';
import { getPeakClimbingPackage } from '../page';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPeakClimbingPackage(slug);

  if (!pkg) {
    return {
      title: `Peak Climbing - ${siteConfig.name}`,
      description: `Explore peak climbing expeditions in Nepal with ${siteConfig.name}.`,
    };
  }

  return {
    title: `${pkg.title} | ${siteConfig.name}`,
    description: pkg.shortDescription,
    keywords: [pkg.title, pkg.region, 'peak climbing', 'Nepal', 'expedition'],
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: `${pkg.title} | ${siteConfig.name}`,
      description: pkg.shortDescription,
      siteName: siteConfig.name,
      type: 'website',
      images: [{ url: pkg.image }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${pkg.title} | ${siteConfig.name}`,
      description: pkg.shortDescription,
      images: [pkg.image],
    },
  };
}

export default async function PeakClimbingDetailPage({ params }: Props): Promise<JSX.Element> {
  const { slug } = await params;
  const pkg = getPeakClimbingPackage(slug);

  if (!pkg) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <PeakClimbingDetail pkg={pkg} />
    </main>
  );
}
