/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin edit blog post page.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useEffect, useState, type JSX } from 'react';
import { useParams } from 'next/navigation';
import { adminService } from '@/services/endpoints/admin';
import { BlogPostForm } from '@/components/admin/blog-post-form';
import { ErrorState } from '@/components/ui/error-state';
import type { BlogPost } from '@/types/blog';

export default function AdminEditBlogPostPage(): JSX.Element {
  // The URL uses the post slug (e.g. /admin/blog/my-post/edit),
  // but the route param is named "id" to avoid Next.js dev cache
  // issues when renaming route directories.
  const { id: slug } = useParams<{ id: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadPost(): Promise<void> {
      try {
        // Backend uses slug for route model binding (getRouteKeyName),
        // so we can fetch directly using the slug from the URL.
        const response = await adminService.getBlogPost(slug);
        if (!cancelled) {
          setPost(response.data);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Blog post not found.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPost();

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

  if (error || !post) {
    return <ErrorState message={error ?? 'Blog post not found.'} />;
  }

  return (
    <div className="space-y-6">
      {/* key={post.slug} forces the form to re-mount with the correct
          default values when navigating between different posts. */}
      <BlogPostForm key={post.slug} post={post} />
    </div>
  );
}
