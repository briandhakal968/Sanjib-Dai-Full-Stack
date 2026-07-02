/**
 * Blog sidebar component
 * @module Components/Features/Blog/BlogSidebar
 * @description Blog sidebar with categories (with post counts),
 * recent posts list, tags cloud, and newsletter signup form.
 */

'use client';

import { useState, useCallback, type ReactNode } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/cn';
import { resolveMediaUrl } from '@/lib/utils';
import { Routes } from '@/constants/routes';
import type { BlogPost, BlogCategory } from '@/types/blog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, ArrowRight, ChevronRight } from 'lucide-react';

export interface BlogSidebarProps {
  /** @description Available categories with post counts */
  categories: BlogCategory[];
  /** @description Recent blog posts */
  recentPosts: BlogPost[];
  /** @description Tags for the tag cloud */
  tags?: string[];
  /** @description Callback when a category is selected */
  onCategoryChange?: (slug: string | null) => void;
  /** @description Additional class names */
  className?: string;
}

/**
 * Blog sidebar with category list, recent posts, tags cloud,
 * and newsletter signup form.
 */
export function BlogSidebar({
  categories,
  recentPosts,
  tags = [],
  onCategoryChange,
  className,
}: BlogSidebarProps): ReactNode {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleNewsletterSubmit = useCallback(
    async (e: React.FormEvent): Promise<void> => {
      e.preventDefault();
      if (!newsletterEmail.trim()) return;
      setNewsletterLoading(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setNewsletterSuccess(true);
        setNewsletterEmail('');
      } finally {
        setNewsletterLoading(false);
      }
    },
    [newsletterEmail],
  );

  return (
    <div className={cn('space-y-6', className)}>
      {/* Recent posts */}
      {recentPosts.length > 0 && (
        <Card variant="default" padding="md">
          <CardHeader>
            <CardTitle>Recent Posts</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3" role="list">
              {recentPosts.map((post) => (
                <li key={post.id}>
                  <Link
                    href={Routes.BLOG_DETAIL(post.slug)}
                    className="group flex items-start gap-3 rounded-md p-1.5 transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text"
                  >
                    {post.featuredImage?.url && (
                      <img
                        src={resolveMediaUrl(post.featuredImage.url)}
                        alt=""
                        className="mt-0.5 h-12 w-12 shrink-0 rounded-md object-cover"
                        aria-hidden="true"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-medium text-gray-900 transition-colors group-hover:text-yellow line-clamp-2">
                        {post.title}
                      </h4>
                      <p className="font-medium mt-0.5 text-xs text-gray-500">
                        {new Date(post.publishedAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Tags cloud */}
      {tags.length > 0 && (
        <Card variant="default" padding="md">
          <CardHeader>
            <CardTitle>Tags</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <Badge key={tag} variant="outline" size="sm" className="cursor-pointer hover:bg-gray-100 transition-colors">
                  #{tag}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Newsletter signup */}
      <Card variant="default" padding="md">
        <CardHeader>
          <CardTitle>Newsletter</CardTitle>
        </CardHeader>
        <CardContent>
          {newsletterSuccess ? (
            <div className="rounded-lg bg-green-50 p-3 text-center text-sm text-green-700">
              Thanks for subscribing! Check your inbox.
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <p className="font-medium text-sm text-gray-600">
                Get the latest travel tips and updates.
              </p>
              <Input
                id="sidebar-newsletter-email"
                type="email"
                placeholder="Enter your email"
                leftIcon={<Mail className="h-4 w-4" />}
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
                aria-label="Email for newsletter"
              />
              <Button
                type="submit"
                variant="primary"
                size="sm"
                className="w-full"
                loading={newsletterLoading}
              >
                Subscribe
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
