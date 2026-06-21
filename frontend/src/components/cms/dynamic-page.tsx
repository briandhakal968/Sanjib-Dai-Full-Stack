/**
 * Dynamic CMS page renderer
 * @module Components/CMS/DynamicPage
 * @description Renders dynamic CMS pages by mapping each section type
 * to its corresponding component. Supports hero, text, image, gallery,
 * FAQ, cards, form, CTA, testimonials, partners, and contact sections.
 * Includes loading and fallback handling for unknown types.
 */

'use client';

import { type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { cn } from '@/lib/cn';
import { SectionType, type PageSection, type DynamicPage as DynamicPageType } from '@/types/cms';
import { LoadingState } from '@/components/ui/loading-state';
import { ErrorState } from '@/components/ui/error-state';
import { EmptyState } from '@/components/ui/empty-state';
import { LayoutTemplate } from 'lucide-react';

// Lazy-loaded section components
const HeroSection = dynamic(() => import('./sections/hero-section'), {
  loading: () => <LoadingState variant="skeleton" skeletonType="card" skeletonCount={1} />,
});

const TextSection = dynamic(() => import('./sections/text-section'), {
  loading: () => <LoadingState variant="skeleton" skeletonType="text" skeletonCount={1} />,
});

const ImageSection = dynamic(() => import('./sections/image-section'), {
  loading: () => <LoadingState variant="skeleton" skeletonType="card" skeletonCount={1} />,
});

const GallerySection = dynamic(() => import('./sections/gallery-section'), {
  loading: () => <LoadingState variant="skeleton" skeletonType="card" skeletonCount={1} />,
});

const FAQSection = dynamic(() => import('./sections/faq-section'), {
  loading: () => <LoadingState variant="skeleton" skeletonType="text" skeletonCount={1} />,
});

const CardsSection = dynamic(() => import('./sections/cards-section'), {
  loading: () => <LoadingState variant="skeleton" skeletonType="card" skeletonCount={3} />,
});

const FormSection = dynamic(() => import('./sections/form-section'), {
  loading: () => <LoadingState variant="skeleton" skeletonType="text" skeletonCount={1} />,
});

const CTASection = dynamic(() => import('./sections/cta-section'), {
  loading: () => <LoadingState variant="skeleton" skeletonType="card" skeletonCount={1} />,
});

const TestimonialsSection = dynamic(() => import('./sections/testimonials-section'), {
  loading: () => <LoadingState variant="skeleton" skeletonType="card" skeletonCount={2} />,
});

const PartnersSection = dynamic(() => import('./sections/partners-section'), {
  loading: () => <LoadingState variant="skeleton" skeletonType="card" skeletonCount={3} />,
});

const ContactSection = dynamic(() => import('./sections/contact-section'), {
  loading: () => <LoadingState variant="skeleton" skeletonType="text" skeletonCount={1} />,
});

export interface DynamicPageProps {
  /** @description The CMS page data to render */
  page: DynamicPageType | null;
  /** @description Whether the page data is currently loading */
  isLoading?: boolean;
  /** @description Error object if data fetch failed */
  error?: Error | null;
  /** @description Additional class names */
  className?: string;
}

/** Maps each SectionType to its corresponding React component. */
const sectionComponents: Record<SectionType, React.ComponentType<{ section: PageSection }>> = {
  [SectionType.HERO]: HeroSection,
  [SectionType.TEXT]: TextSection,
  [SectionType.IMAGE]: ImageSection,
  [SectionType.GALLERY]: GallerySection,
  [SectionType.FAQ]: FAQSection,
  [SectionType.CARDS]: CardsSection,
  [SectionType.FORM]: FormSection,
  [SectionType.CTA]: CTASection,
  [SectionType.TESTIMONIALS]: TestimonialsSection,
  [SectionType.PARTNERS]: PartnersSection,
  [SectionType.CONTACT]: ContactSection,
};

/** Fallback component for unknown/unhandled section types. */
function FallbackSection({ section }: { section: PageSection }): ReactNode {
  return (
    <div className="rounded-lg border border-dashed border-blue-300 bg-blue-50 p-6 text-center">
      <p className="text-sm font-medium text-blue-800">
        Unknown section type: <code className="rounded bg-blue-100 px-1.5 py-0.5 font-mono text-xs">{section.type}</code>
      </p>
    </div>
  );
}

/**
 * Dynamic CMS page renderer.
 * Iterates over page sections, mapping each SectionType to the appropriate
 * component. Handles loading, error, and empty states.
 */
export function DynamicPage({
  page,
  isLoading = false,
  error = null,
  className,
}: DynamicPageProps): ReactNode {
  if (isLoading) {
    return (
      <div className={cn('space-y-8', className)} role="status" aria-live="polite">
        <LoadingState variant="skeleton" skeletonType="card" skeletonCount={3} />
        <LoadingState variant="skeleton" skeletonType="text" skeletonCount={2} />
        <LoadingState variant="skeleton" skeletonType="card" skeletonCount={2} />
        <span className="sr-only">Loading page content...</span>
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState
        message={error.message ?? 'Failed to load page content.'}
        error={error}
        className={className}
      />
    );
  }

  if (!page) {
    return (
      <EmptyState
        icon={<LayoutTemplate className="h-12 w-12" />}
        title="Page not found"
        description="The requested page does not exist or has not been published."
        className={className}
      />
    );
  }

  if (!page.content || page.content.length === 0) {
    return (
      <EmptyState
        icon={<LayoutTemplate className="h-12 w-12" />}
        title="Empty page"
        description="This page has no content sections yet."
        className={className}
      />
    );
  }

  return (
    <div className={cn('', className)}>
      {page.content.map((section) => {
        const SectionComponent = sectionComponents[section.type] ?? FallbackSection;
        return <SectionComponent key={section.id} section={section} />;
      })}
    </div>
  );
}
