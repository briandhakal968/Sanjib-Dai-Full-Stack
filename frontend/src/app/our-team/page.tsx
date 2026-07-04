import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { Routes } from '@/constants/routes';
import { placeholderImages } from '@/config/demo-images';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { TeamIntroSection, PersonHeroSection, GallerySection } from '@/components/features/home/team-animations/animated-team-sections';
import { peopleData, otherTeamMembers } from '@/components/features/home/team-animations/people-data';
import { OtherTeamSection } from '@/components/features/team/other-team-section';
import { getPageBanner, resolveBannerUrl } from '@/lib/cms';

export const revalidate = 3600;

export function generateMetadata(): Metadata {
  return {
    title: `Our Team - ${siteConfig.name}`,
    description: `Meet the experienced guides, planners, and hospitality team behind ${siteConfig.name}.`,
    keywords: DEFAULT_SEO.keywords,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: `Our Team - ${siteConfig.name}`,
      description: `Meet the experienced guides, planners, and hospitality team behind ${siteConfig.name}.`,
      url: `${siteConfig.url}${Routes.OUR_TEAM}`,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'website',
      images: [{ url: placeholderImages.tour }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Our Team - ${siteConfig.name}`,
      description: `Meet the experienced guides, planners, and hospitality team behind ${siteConfig.name}.`,
      images: [placeholderImages.tour],
    },
    alternates: {
      canonical: `${siteConfig.url}${Routes.OUR_TEAM}`,
    },
  };
}

export default async function OurTeamPage() {
  const { banner } = await getPageBanner('our-team');
  const heroImage = resolveBannerUrl(banner, placeholderImages.tour);

  return (
    <main className="min-h-screen bg-white font-poppins">
      <TrekkingStyleHero
        title="Our Team"
        backgroundImage={heroImage}
        backgroundPosition="center 20%"
      />

      <TeamIntroSection />

      {peopleData.map((person, index) => (
        <div key={person.name}>
          <PersonHeroSection data={person} personIndex={index} />
          <GallerySection images={person.galleryImages} />
        </div>
      ))}

      <OtherTeamSection members={otherTeamMembers} />
    </main>
  );
}
