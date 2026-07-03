/**
 * Dynamic CMS page content wrapper (client-side fetch)
 * @module Components/Pages/DynamicPageContent
 * @description Wraps the DynamicPage component to fetch page data from
 * the API and render its content. Designed for simple content pages like
 * Privacy Policy and Terms and Conditions that use TEXT sections.
 */

'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { DynamicPage } from '@/components/cms/dynamic-page';
import type { DynamicPage as DynamicPageType } from '@/types/cms';
import { cmsService } from '@/services/endpoints/cms';

export interface DynamicPageContentProps {
  /** @description The slug of the CMS page to load and render */
  slug: string;
  /** @description Additional class names for the wrapper */
  className?: string;
}

export function DynamicPageContent({ slug, className }: DynamicPageContentProps): ReactNode {
  const [page, setPage] = useState<DynamicPageType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load(): Promise<void> {
      setIsLoading(true);
      setError(null);
      try {
        const response = await cmsService.getPageBySlug(slug);
        if (cancelled) return;
        if (response.success && response.data) {
          setPage(response.data);
        } else {
          setError(new Error('Page not found.'));
        }
      } catch (err: unknown) {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : 'Failed to load page.';
          setError(new Error(message));
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  return (
    <div className={className}>
      <DynamicPage page={page} isLoading={isLoading} error={error} />
    </div>
  );
}
