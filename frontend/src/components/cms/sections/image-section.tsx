/**
 * Image section component for CMS pages
 * @module Components/CMS/Sections/ImageSection
 */

import { type ReactNode } from 'react';
import type { PageSection } from '@/types/cms';
import { resolveMediaUrl } from '@/lib/utils';

export interface ImageSectionProps {
  section: PageSection;
}

export default function ImageSection({ section }: ImageSectionProps): ReactNode {
  const image = section.media?.[0];

  return (
    <section className="py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {section.title && (
          <h2 className="mb-6 text-2xl font-bold text-gray-900">{section.title}</h2>
        )}
        {image ? (
          <figure>
            <img
              src={resolveMediaUrl(image.url)}
              alt={image.alt ?? section.title ?? ''}
              className="w-full rounded-xl object-cover"
              loading="lazy"
            />
            {image.caption && (
              <figcaption className="mt-2 text-center text-sm text-gray-500">{image.caption}</figcaption>
            )}
          </figure>
        ) : (
          <div className="flex h-64 items-center justify-center rounded-xl bg-gray-100 text-gray-400">
            No image available
          </div>
        )}
      </div>
    </section>
  );
}
