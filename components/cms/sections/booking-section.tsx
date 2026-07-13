/**
 * Booking section for dynamic package renderer
 * @module Components/CMS/Sections/BookingSection
 */

import { type ReactNode } from 'react';
import type { PageSection } from '@/types/cms';
import { Button } from '@/components/ui/button';
import { CalendarCheck } from 'lucide-react';

export interface BookingSectionProps {
  section: PageSection;
}

export default function BookingSection({ section }: BookingSectionProps): ReactNode {
  return (
    <section className="bg-gray-50 py-12">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        {section.title && (
          <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
        )}
        {section.content && (
          <p className="font-medium mt-2 text-gray-600" dangerouslySetInnerHTML={{ __html: section.content }} />
        )}
        <div className="mt-6">
          <Button variant="primary" size="lg">
            <CalendarCheck className="h-5 w-5" />
            Book This Package
          </Button>
        </div>
      </div>
    </section>
  );
}
