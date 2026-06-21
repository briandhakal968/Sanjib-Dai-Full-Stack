import type { JSX } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { siteConfig } from '@/config/site';
import { MountainBikingDetail } from '@/components/features/mountain-biking/mountain-biking-detail';
import { getMountainBikingPackage } from '../page';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getMountainBikingPackage(slug);

  if (!pkg) {
    return {
      title: `Mountain Biking - ${siteConfig.name}`,
      description: `Explore mountain biking adventures in Nepal with ${siteConfig.name}.`,
    };
  }

  return {
    title: `${pkg.title} | ${siteConfig.name}`,
    description: pkg.shortDescription,
    keywords: [pkg.title, pkg.region, 'mountain biking', 'Nepal', 'cycling'],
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

export default async function MountainBikingDetailPage({ params }: Props): Promise<JSX.Element> {
  const { slug } = await params;
  const pkg = getMountainBikingPackage(slug);

  if (!pkg) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <MountainBikingDetail pkg={pkg} />
    </main>
  );
}
