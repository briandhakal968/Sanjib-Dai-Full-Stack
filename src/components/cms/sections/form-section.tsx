/**
 * Form section component for CMS pages
 * @module Components/CMS/Sections/FormSection
 */

import { type ReactNode } from 'react';
import type { PageSection } from '@/types/cms';

export interface FormSectionProps {
  section: PageSection;
}

export default function FormSection({ section }: FormSectionProps): ReactNode {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        {section.title && (
          <h2 className="mb-6 text-2xl font-bold text-gray-900">{section.title}</h2>
        )}
        <div
          className="prose prose-sm max-w-none text-gray-600"
          dangerouslySetInnerHTML={{ __html: section.content }}
        />
        <div className="mt-6 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-8 text-center text-sm text-gray-500">
          Form embed will render here
        </div>
      </div>
    </section>
  );
}
