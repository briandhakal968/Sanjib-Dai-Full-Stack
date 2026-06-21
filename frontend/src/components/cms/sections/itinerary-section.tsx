/**
 * Itinerary section for dynamic package renderer
 * @module Components/CMS/Sections/ItinerarySection
 */

import { type ReactNode } from 'react';
import type { PageSection } from '@/types/cms';

export interface ItinerarySectionProps {
  section: PageSection;
}

export default function ItinerarySection({ section }: ItinerarySectionProps): ReactNode {
  return (
    <section className="py-8">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {section.title && (
          <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
        )}
        {section.content && (
          <div className="prose prose-lg mt-4 max-w-none text-gray-600" dangerouslySetInnerHTML={{ __html: section.content }} />
        )}
      </div>
    </section>
  );
}
