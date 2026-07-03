/**
 * CTA section component for CMS pages
 * @module Components/CMS/Sections/CTASection
 */

import { type ReactNode } from 'react';
import Link from 'next/link';
import type { PageSection } from '@/types/cms';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export interface CTASectionProps {
  section: PageSection;
}

export default function CTASection({ section }: CTASectionProps): ReactNode {
  const ctaUrl = section.settings?.ctaUrl ?? '#';
  const ctaLabel = section.settings?.ctaLabel ?? 'Get Started';

  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-800 py-16">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        {section.title && (
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{section.title}</h2>
        )}
        {section.content && (
          <p className="font-medium mt-4 text-lg text-blue-100" dangerouslySetInnerHTML={{ __html: section.content }} />
        )}
        <div className="mt-8">
          <Button variant="secondary" size="lg" asChild>
            <Link href={ctaUrl}>
              {ctaLabel}
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
