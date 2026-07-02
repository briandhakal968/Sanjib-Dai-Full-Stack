/**
 * Testimonials section component for CMS pages
 * @module Components/CMS/Sections/TestimonialsSection
 */

import { type ReactNode } from 'react';
import type { PageSection } from '@/types/cms';
import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';

export interface TestimonialsSectionProps {
  section: PageSection;
}

interface Testimonial {
  name: string;
  role?: string;
  content: string;
  rating?: number;
  avatar?: string;
}

export default function TestimonialsSection({ section }: TestimonialsSectionProps): ReactNode {
  let testimonials: Testimonial[] = [];
  try {
    testimonials = JSON.parse(section.content);
    if (!Array.isArray(testimonials)) testimonials = [];
  } catch {
    testimonials = [];
  }

  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {section.title && (
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-900 sm:text-3xl">{section.title}</h2>
        )}
        {testimonials.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Card key={i} variant="default" padding="lg">
                <CardContent>
                  {t.rating && (
                    <div className="mb-3 flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-blue-400 text-blue-400" />
                      ))}
                    </div>
                  )}
                  <p className="font-medium text-sm text-gray-600 italic">&ldquo;{t.content}&rdquo;</p>
                  <div className="mt-4 flex items-center gap-3">
                    {t.avatar && (
                      <img src={t.avatar} alt="" loading="lazy" className="h-10 w-10 rounded-full object-cover" />
                    )}
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                      {t.role && <p className="font-medium text-xs text-gray-500">{t.role}</p>}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="font-medium text-center text-gray-400">No testimonials available</p>
        )}
      </div>
    </section>
  );
}
