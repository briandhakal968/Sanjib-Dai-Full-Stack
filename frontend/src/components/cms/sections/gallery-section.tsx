/**
 * Gallery section component for CMS pages
 * @module Components/CMS/Sections/GallerySection
 */

import { type ReactNode } from 'react';
import type { PageSection } from '@/types/cms';
import { resolveMediaUrl } from '@/lib/utils';

export interface GallerySectionProps {
  section: PageSection;
}

export default function GallerySection({ section }: GallerySectionProps): ReactNode {
  const images = section.media ?? [];

  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {section.title && (
          <h2 className="mb-6 text-2xl font-bold text-gray-900">{section.title}</h2>
        )}
        {images.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((image, i) => (
              <figure key={i} className="overflow-hidden rounded-lg">
                <img
                  src={resolveMediaUrl(image.url)}
                  alt={image.alt ?? `Gallery image ${i + 1}`}
                  className="h-48 w-full object-cover transition-transform hover:scale-105"
                  loading="lazy"
                />
                {image.caption && (
                  <figcaption className="p-2 text-xs text-gray-500">{image.caption}</figcaption>
                )}
              </figure>
            ))}
          </div>
        ) : (
          <div className="flex h-48 items-center justify-center rounded-xl bg-gray-100 text-gray-400">
            No images in gallery
          </div>
        )}
      </div>
    </section>
  );
}
