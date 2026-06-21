/**
 * Hero section component for CMS pages
 * @module Components/CMS/Sections/HeroSection
 */

import { type ReactNode } from 'react';
import type { PageSection } from '@/types/cms';

export interface HeroSectionProps {
  section: PageSection;
}

export default function HeroSection({ section }: HeroSectionProps): ReactNode {
  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        {section.title && (
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            {section.title}
          </h1>
        )}
        {section.content && (
          <div className="prose prose-lg mx-auto mt-4 max-w-3xl text-gray-600" dangerouslySetInnerHTML={{ __html: section.content }} />
        )}
      </div>
    </section>
  );
}
