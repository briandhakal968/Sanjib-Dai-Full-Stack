/**
 * FAQ section component for CMS pages
 * @module Components/CMS/Sections/FAQSection
 */

import { type ReactNode } from 'react';
import type { PageSection } from '@/types/cms';
import { DynamicFAQ } from '@/components/cms/dynamic-faq';

export interface FAQSectionProps {
  section: PageSection;
}

export default function FAQSection({ section }: FAQSectionProps): ReactNode {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {section.title && (
          <h2 className="mb-6 text-2xl font-bold text-gray-900">{section.title}</h2>
        )}
        <DynamicFAQ section={section} />
      </div>
    </section>
  );
}
