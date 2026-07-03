/**
 * Text section component for CMS pages
 * @module Components/CMS/Sections/TextSection
 */

import { type ReactNode } from 'react';
import type { PageSection } from '@/types/cms';

export interface TextSectionProps {
  section: PageSection;
}

export default function TextSection({ section }: TextSectionProps): ReactNode {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {section.title && (
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">{section.title}</h2>
        )}
        {section.content && (
          <div className="prose prose-lg mt-4 text-gray-600" dangerouslySetInnerHTML={{ __html: section.content }} />
        )}
      </div>
    </section>
  );
}
