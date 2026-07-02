/**
 * Contact section component for CMS pages
 * @module Components/CMS/Sections/ContactSection
 */

import { type ReactNode } from 'react';
import type { PageSection } from '@/types/cms';
import { Mail, Phone, MapPin } from 'lucide-react';

export interface ContactSectionProps {
  section: PageSection;
}

export default function ContactSection({ section }: ContactSectionProps): ReactNode {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {section.title && (
          <h2 className="mb-6 text-center text-2xl font-bold text-gray-900 sm:text-3xl">{section.title}</h2>
        )}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-gray-200 p-6 text-center">
            <Mail className="mx-auto h-6 w-6 text-blue-600" aria-hidden="true" />
            <h3 className="mt-3 font-semibold text-gray-900">Email</h3>
            <p className="font-medium mt-1 text-sm text-gray-600">info@yakspiritadventures.com</p>
          </div>
          <div className="rounded-xl border border-gray-200 p-6 text-center">
            <Phone className="mx-auto h-6 w-6 text-blue-600" aria-hidden="true" />
            <h3 className="mt-3 font-semibold text-gray-900">Phone</h3>
            <p className="font-medium mt-1 text-sm text-gray-600">+977-1-4XXXXXX</p>
          </div>
          <div className="rounded-xl border border-gray-200 p-6 text-center">
            <MapPin className="mx-auto h-6 w-6 text-blue-600" aria-hidden="true" />
            <h3 className="mt-3 font-semibold text-gray-900">Address</h3>
            <p className="font-medium mt-1 text-sm text-gray-600">Thamel, Kathmandu, Nepal</p>
          </div>
        </div>
        {section.content && (
          <div className="prose prose-sm mx-auto mt-8 max-w-none text-gray-600" dangerouslySetInnerHTML={{ __html: section.content }} />
        )}
      </div>
    </section>
  );
}
