/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin edit CMS page page.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useEffect, useState, type JSX } from 'react';
import { useParams } from 'next/navigation';
import { adminService } from '@/services/endpoints/admin';
import { PageForm } from '@/components/admin/page-form';
import { ErrorState } from '@/components/ui/error-state';
import type { DynamicPage } from '@/types/cms';

export default function AdminEditPagePage(): JSX.Element {
  // The URL uses the page slug (e.g. /admin/pages/about/edit),
  // but the route param is named "id" to avoid Next.js dev cache
  // issues when renaming route directories.
  const { id: slug } = useParams<{ id: string }>();
  const [page, setPage] = useState<DynamicPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadPage(): Promise<void> {
      try {
        const response = await adminService.getPage(slug);
        if (!cancelled) {
          setPage(response.data);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Page not found.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPage();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-navy-900" />
          <span className="text-sm font-medium text-gray-500">Loading...</span>
        </div>
      </div>
    );
  }

  if (error || !page) {
    return <ErrorState message={error ?? 'Page not found.'} />;
  }

  return (
    <div className="space-y-6">
      {/* key={page.slug} forces the form to re-mount with the correct
          default values when navigating between different pages. */}
      <PageForm key={page.slug} page={page} />
    </div>
  );
}
