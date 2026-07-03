/**
 * Dynamic package content renderer
 * @module Components/CMS/DynamicPackage
 * @description Renders package/tour details from CMS data including
 * tour info, itinerary, gallery, and booking form sections.
 */

'use client';

import { type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { cn } from '@/lib/cn';
import type { PageSection } from '@/types/cms';
import { LoadingState } from '@/components/ui/loading-state';
import { ErrorState } from '@/components/ui/error-state';
import { EmptyState } from '@/components/ui/empty-state';
import { Package } from 'lucide-react';

const TourInfoSection = dynamic(() => import('./sections/tour-info-section'), {
  loading: () => <LoadingState variant="skeleton" skeletonType="card" skeletonCount={1} />,
});

const ItinerarySection = dynamic(() => import('./sections/itinerary-section'), {
  loading: () => <LoadingState variant="skeleton" skeletonType="text" skeletonCount={3} />,
});

const GallerySection = dynamic(() => import('./sections/gallery-section'), {
  loading: () => <LoadingState variant="skeleton" skeletonType="card" skeletonCount={1} />,
});

const BookingSection = dynamic(() => import('./sections/booking-section'), {
  loading: () => <LoadingState variant="skeleton" skeletonType="text" skeletonCount={1} />,
});

export interface DynamicPackageProps {
  /** @description Array of CMS sections for the package */
  sections: PageSection[];
  /** @description Package/tour name */
  name?: string;
  /** @description Whether data is loading */
  isLoading?: boolean;
  /** @description Error object if data fetch failed */
  error?: Error | null;
  /** @description Additional class names */
  className?: string;
}

type PackageSectionType = 'tour-info' | 'itinerary' | 'gallery' | 'booking';

interface PackageSectionMap {
  type: PackageSectionType;
  component: React.ComponentType<{ section: PageSection }>;
}

const packageSectionRegistry: PackageSectionMap[] = [
  { type: 'tour-info', component: TourInfoSection },
  { type: 'itinerary', component: ItinerarySection },
  { type: 'gallery', component: GallerySection },
  { type: 'booking', component: BookingSection },
];

/**
 * Renders dynamic package/tour content from CMS sections.
 * Maps package-specific section types to their corresponding components.
 * Falls back gracefully for unknown sections.
 */
export function DynamicPackage({
  sections,
  name,
  isLoading = false,
  error = null,
  className,
}: DynamicPackageProps): ReactNode {
  if (isLoading) {
    return (
      <div className={cn('space-y-8', className)} role="status" aria-live="polite">
        <LoadingState variant="skeleton" skeletonType="card" skeletonCount={1} />
        <LoadingState variant="skeleton" skeletonType="text" skeletonCount={3} />
        <LoadingState variant="skeleton" skeletonType="card" skeletonCount={1} />
        <span className="sr-only">Loading package details...</span>
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState
        message={error.message ?? 'Failed to load package details.'}
        error={error}
        className={className}
      />
    );
  }

  if (!sections || sections.length === 0) {
    return (
      <EmptyState
        icon={<Package className="h-12 w-12" />}
        title={name ?? 'Package not found'}
        description="The requested package has no content sections."
        className={className}
      />
    );
  }

  return (
    <div className={cn('space-y-12', className)}>
      {name && (
        <div className="border-b border-gray-200 pb-4">
          <h1 className="text-3xl font-bold text-gray-900">{name}</h1>
        </div>
      )}

      {sections.map((section) => {
        const registryEntry = packageSectionRegistry.find(
          (entry) => entry.type === section.type,
        );

        if (registryEntry) {
          const SectionComponent = registryEntry.component;
          return <SectionComponent key={section.id} section={section} />;
        }

        // Fallback: render unknown section as generic content
        return (
          <div key={section.id} className="rounded-lg border border-dashed border-gray-300 p-6">
            {section.title && (
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{section.title}</h2>
            )}
            {section.content && (
              <div
                className="prose prose-sm max-w-none text-gray-600"
                dangerouslySetInnerHTML={{ __html: section.content }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
