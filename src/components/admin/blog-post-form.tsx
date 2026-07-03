/**
 * Admin blog post create/edit form — WordPress + Yoast SEO style
 * @module Components/Admin/BlogPostForm
 * @description WordPress-style blog post editor with Tiptap rich text,
 * media library picker for featured image, and Yoast-like SEO panel.
 */

'use client';

import type { JSX } from 'react';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod/v4';
import { adminService, type AdminBlogPostInput, type AdminBlogCategory } from '@/services/endpoints/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { TiptapEditor } from '@/components/ui/tiptap-editor';
import { MediaLibraryPicker } from '@/components/admin/media-library-picker';
import type { BlogPost } from '@/types/blog';
import type { MediaItem } from '@/types/media';
import {
  Image as ImageIcon,
  Globe,
  Save,
  ArrowLeft,
  Search,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Library,
  FolderTree,
} from 'lucide-react';
import { cn } from '@/lib/cn';

const blogPostSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  slug: z.string().min(1, 'Slug is required'),
  content: z.string().min(1, 'Content is required'),
  featuredImageUrl: z.string().min(1, 'Featured image is required'),
  featuredImageAlt: z.string().min(1, 'Alt text is required for accessibility'),
  categoryId: z.string().min(1, 'Category is required'),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  focusKeyword: z.string().optional(),
});

type BlogPostFormData = z.infer<typeof blogPostSchema>;

interface BlogPostFormProps {
  post?: BlogPost;
}

/**
 * Reusable box component for the right-hand meta panels.
 */
function MetaBox({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
}): JSX.Element {
  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center gap-2 border-b border-gray-200 px-5 py-3.5">
        <Icon className="h-4 w-4 text-text" aria-hidden="true" />
        <h3 className="text-sm font-bold text-navy">{title}</h3>
      </div>
      <div className="space-y-4 p-5">{children}</div>
    </div>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }): JSX.Element {
  return (
    <label className="block text-xs font-semibold uppercase tracking-wide text-gray-900">
      {children}
    </label>
  );
}

/**
 * Yoast-style SEO analysis - checks keyword presence in various fields.
 */
function analyzeSeo(
  focusKeyword: string,
  title: string,
  slug: string,
  content: string,
  seoDescription: string,
): { checks: Array<{ label: string; passed: boolean }>; score: 'good' | 'ok' | 'bad' } {
  const checks: Array<{ label: string; passed: boolean }> = [];
  const kw = focusKeyword.trim().toLowerCase();

  if (!kw) {
    return { checks: [], score: 'bad' };
  }

  const plainContent = content.replace(/<[^>]+>/g, '').toLowerCase();
  const titleLower = title.toLowerCase();
  const slugLower = slug.toLowerCase();
  const descLower = seoDescription.toLowerCase();

  checks.push({
    label: 'Focus keyword appears in the SEO title',
    passed: titleLower.includes(kw),
  });

  checks.push({
    label: 'Focus keyword appears in the URL/slug',
    passed: slugLower.includes(kw.replace(/\s+/g, '-')),
  });

  checks.push({
    label: 'Focus keyword appears in the meta description',
    passed: descLower.includes(kw),
  });

  const firstParagraph = plainContent.split('</p>')[0] ?? plainContent;
  checks.push({
    label: 'Focus keyword appears in the first paragraph',
    passed: firstParagraph.includes(kw),
  });

  const wordCount = plainContent.split(/\s+/).filter(Boolean).length;
  checks.push({
    label: `Content has at least 300 words (currently ${wordCount})`,
    passed: wordCount >= 300,
  });

  const keywordCount = (plainContent.match(new RegExp(kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) ?? []).length;
  const density = wordCount > 0 ? (keywordCount / wordCount) * 100 : 0;
  checks.push({
    label: `Keyword density is between 1-3% (currently ${density.toFixed(1)}%)`,
    passed: density >= 1 && density <= 3,
  });

  const passedCount = checks.filter((c) => c.passed).length;
  const score: 'good' | 'ok' | 'bad' = passedCount === checks.length ? 'good' : passedCount >= checks.length / 2 ? 'ok' : 'bad';

  return { checks, score };
}

export function BlogPostForm({ post }: BlogPostFormProps): JSX.Element {
  const router = useRouter();
  const [categories, setCategories] = useState<AdminBlogCategory[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const slugManuallyEdited = useRef(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<BlogPostFormData>({
    resolver: zodResolver(blogPostSchema),
    defaultValues: post
      ? {
          title: post.title,
          slug: post.slug,
          content: post.content,
          featuredImageUrl: post.featuredImage?.url ?? '',
          featuredImageAlt: post.featuredImage?.alt ?? '',
          categoryId: post.category?.id ?? '',
          seoTitle: post.seo?.title ?? '',
          seoDescription: post.seo?.description ?? '',
          focusKeyword: '',
        }
      : {
          title: '',
          slug: '',
          content: '',
          featuredImageUrl: '',
          featuredImageAlt: '',
          categoryId: '',
          seoTitle: '',
          seoDescription: '',
          focusKeyword: '',
        },
  });

  const slugValue = watch('slug');
  const titleValue = watch('title');
  const contentValue = watch('content');
  const featuredImageUrl = watch('featuredImageUrl');
  const featuredImageAlt = watch('featuredImageAlt');
  const seoTitle = watch('seoTitle') ?? '';
  const seoDescription = watch('seoDescription') ?? '';
  const focusKeyword = watch('focusKeyword') ?? '';

  /**
   * Slug auto-generation: converts the full title to a URL-friendly slug
   * (lowercase, spaces → dashes, special chars removed). Only auto-generates
   * when the admin has not manually edited the slug field.
   */
  useEffect(() => {
    if (!titleValue) return;
    if (slugManuallyEdited.current) return;

    const generatedSlug = titleValue
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 200);

    if (generatedSlug && generatedSlug !== slugValue) {
      setValue('slug', generatedSlug, { shouldValidate: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [titleValue]);

  /**
   * Track if the admin manually edits the slug field.
   * Once edited, we stop auto-generating from the title.
   */
  useEffect(() => {
    // If the slug is currently empty, reset the manual-edit flag so
    // the next title change will re-generate it.
    if (!slugValue) {
      slugManuallyEdited.current = false;
      return;
    }
    // We can't reliably detect "manual edit" from a value change alone
    // (auto-generation also changes the value), so this effect mainly
    // keeps the ref alive. The actual manual-edit detection happens
    // in the slug input's onChange below.
  }, [slugValue]);

  // Auto-generate SEO title from post title if empty (only for new posts)
  useEffect(() => {
    if (titleValue && !post && !seoTitle) {
      setValue('seoTitle', titleValue, { shouldValidate: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [titleValue, post, setValue]);

  useEffect(() => {
    let cancelled = false;

    async function loadCategories(): Promise<void> {
      try {
        const response = await adminService.getBlogCategories();
        if (!cancelled) {
          setCategories(response.data);
        }
      } finally {
        if (!cancelled) {
          setCategoriesLoading(false);
        }
      }
    }

    loadCategories();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (post) {
      reset({
        title: post.title,
        slug: post.slug,
        content: post.content,
        featuredImageUrl: post.featuredImage?.url ?? '',
        featuredImageAlt: post.featuredImage?.alt ?? '',
        categoryId: post.category?.id ?? '',
        seoTitle: post.seo?.title ?? '',
        seoDescription: post.seo?.description ?? '',
        focusKeyword: '',
      });
    }
  }, [post, reset]);

  const handleMediaSelect = (item: MediaItem) => {
    setSelectedMedia(item);
    setValue('featuredImageUrl', item.path, { shouldValidate: true });
    if (item.originalName && !featuredImageAlt) {
      setValue('featuredImageAlt', item.originalName, { shouldValidate: true });
    }
  };

  const handleRemoveImage = () => {
    setSelectedMedia(null);
    setValue('featuredImageUrl', '', { shouldValidate: true });
    setValue('featuredImageAlt', '', { shouldValidate: true });
  };

  const onSubmit = async (data: BlogPostFormData): Promise<void> => {
    setSubmitError(null);
    setSubmitting(true);

    const payload: AdminBlogPostInput = {
      title: data.title,
      slug: data.slug,
      content: data.content,
      featuredImage: {
        url: data.featuredImageUrl,
        alt: data.featuredImageAlt,
        type: 'image',
      },
      categoryId: data.categoryId,
      tags: [],
      status: 'published',
      seo: {
        title: data.seoTitle || data.title,
        description: data.seoDescription || '',
        keywords: data.focusKeyword ? [data.focusKeyword] : [],
      },
      readingTime: 0,
    };

    try {
      if (post) {
        await adminService.updateBlogPost(post.slug, payload);
      } else {
        await adminService.createBlogPost(payload);
      }
      router.push('/admin/blog');
    } catch (err: unknown) {
      let message = 'Failed to save blog post.';
      if (err instanceof Error) {
        message = err.message;
      } else if (err && typeof err === 'object' && 'message' in err) {
        message = String((err as { message: unknown }).message);
      } else if (typeof err === 'string') {
        message = err;
      }
      setSubmitError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const seoAnalysis = analyzeSeo(focusKeyword, titleValue, slugValue, contentValue, seoDescription);

  const seoScoreColor = {
    good: 'bg-green-500',
    ok: 'bg-yellow',
    bad: 'bg-red-500',
  } as const;

  const seoScoreLabel = {
    good: 'Good',
    ok: 'Needs improvement',
    bad: 'Needs work',
  } as const;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {submitError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">
          {submitError}
        </div>
      )}

      {/* Back to Posts — above the title */}
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => router.push('/admin/blog')}
        >
          <ArrowLeft className="mr-1.5 h-4 w-4" />
          Back to Posts
        </Button>
      </div>

      {/* Main two-column layout */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_400px]">
        {/* Main Column — full width */}
        <div className="min-w-0 space-y-6">
          {/* Title box */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <FieldLabel>Post Title</FieldLabel>
            <textarea
              {...register('title')}
              placeholder="Enter post title..."
              rows={1}
              className="mt-1.5 w-full resize-none field-sizing-content overflow-hidden rounded-lg border border-gray-500 bg-white px-3 py-2.5 text-2xl font-extrabold leading-tight text-gray-950 placeholder:text-navy focus:border-gray-300 focus:outline-none focus:ring-1 focus:ring-text"
            />
            {errors.title && <p className="font-medium mt-1 text-xs text-red-500">{errors.title.message}</p>}

            {/* Permalink */}
            <div className="mt-3 flex flex-wrap items-start gap-x-2 gap-y-1 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-900">
              <Globe className="mt-1.5 h-3.5 w-3.5 shrink-0" />
              <span className="shrink-0 pt-1.5 font-medium text-gray-900">/blog/</span>
              <textarea
                {...register('slug', {
                  onChange: () => {
                    slugManuallyEdited.current = true;
                  },
                })}
                placeholder="post-url-slug"
                rows={1}
                className="min-w-0 flex-1 resize-none field-sizing-content overflow-hidden break-all rounded border border-transparent bg-white px-2 py-1 text-sm font-medium text-navy outline-none transition-colors focus:border-gray-300"
              />
            </div>
            {errors.slug && <p className="font-medium mt-1 text-xs text-red-500">{errors.slug.message}</p>}
          </div>

          {/* Content editor box */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <FieldLabel>Content</FieldLabel>
            <div className="mt-2">
              <TiptapEditor
                content={contentValue}
                onChange={(html) => setValue('content', html, { shouldValidate: true })}
                error={errors.content?.message}
              />
            </div>
          </div>
        </div>

        {/* Sidebar — Featured Image + Category + SEO */}
        <div className="space-y-4">
          {/* Actions Box — Update/Publish + Cancel */}
          <MetaBox title="Actions" icon={Save}>
            <div className="flex gap-2">
              <Button type="submit" variant="primary" disabled={submitting} loading={submitting} className="w-[75%]">
                <Save className="mr-1.5 h-4 w-4" />
                {post ? 'Update' : 'Publish'}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => router.push('/admin/blog')}
                disabled={submitting}
                className="w-[20%]"
              >
                Cancel
              </Button>
            </div>
          </MetaBox>

          {/* Featured Image Box */}
          <MetaBox title="Featured Image" icon={ImageIcon}>
            {featuredImageUrl ? (
              <div className="space-y-3">
                <div className="relative aspect-video overflow-hidden rounded-lg border border-gray-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={featuredImageUrl}
                    alt={featuredImageAlt || 'Featured image'}
                    className="h-full w-full object-cover"
                  />
                </div>
                <Input
                  label="Alt Text (required)"
                  placeholder="Describe this image for SEO and accessibility..."
                  error={errors.featuredImageAlt?.message}
                  {...register('featuredImageAlt')}
                />
                <p className="font-medium text-xs text-gray-900">
                  Alt text helps search engines and visually impaired users understand the image.
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => setPickerOpen(true)}
                  >
                    <Library className="mr-1.5 h-3.5 w-3.5" />
                    Replace
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleRemoveImage}
                    className="text-red-600 hover:bg-red-50 hover:text-red-700"
                  >
                    Remove
                  </Button>
                </div>
              </div>
            ) : (
              <div>
                <div
                  onClick={() => setPickerOpen(true)}
                  className="flex aspect-video cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 transition-colors hover:border-gray-300 hover:bg-white/30"
                >
                  <Library className="h-8 w-8 text-text" />
                  <p className="mt-2 text-sm font-medium text-gray-900">Select from Media Library</p>
                  <p className="font-medium text-xs text-text">or upload a new image</p>
                </div>
                {errors.featuredImageUrl && <p className="font-medium mt-1 text-xs text-red-500">{errors.featuredImageUrl.message}</p>}
              </div>
            )}
          </MetaBox>

          {/* Category box — below featured image in sidebar */}
          <MetaBox title="Category" icon={FolderTree}>
            <select
              {...register('categoryId')}
              disabled={categoriesLoading}
              className="w-full rounded-lg border-2 border-gray-500 bg-white px-3 py-2.5 text-sm text-gray-950 focus:border-gray-300 focus:outline-none focus:ring-1 focus:ring-text"
            >
              <option value="" className="text-gray-950">{categoriesLoading ? 'Loading categories...' : 'Select a category'}</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id} className="text-gray-950">{cat.name}</option>
              ))}
            </select>
            {errors.categoryId && <p className="font-medium mt-1 text-xs text-red-500">{errors.categoryId.message}</p>}
          </MetaBox>

          {/* Yoast-like SEO Box */}
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-text" />
                <h3 className="text-sm font-bold text-navy">SEO Analysis (Yoast)</h3>
              </div>
              {focusKeyword && (
                <div className="flex items-center gap-2">
                  <div className={cn('h-2 w-2 rounded-full', seoScoreColor[seoAnalysis.score])} />
                  <span className="text-xs font-semibold text-gray-900">
                    {seoScoreLabel[seoAnalysis.score]}
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-4 p-5">
              {/* Focus Keyword */}
              <div>
                <FieldLabel>
                  <span className="flex items-center gap-1.5">
                    <Search className="h-3.5 w-3.5" />
                    Focus Keyword
                  </span>
                </FieldLabel>
                <Input
                  placeholder="e.g. everest base camp trek"
                  className="mt-1.5"
                  error={errors.focusKeyword?.message}
                  {...register('focusKeyword')}
                />
                <p className="font-medium mt-1 text-xs text-gray-900">
                  The main keyword you want this post to rank for in search engines.
                </p>
              </div>

              {/* SEO Title */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <FieldLabel>SEO Title</FieldLabel>
                  <span
                    className={cn(
                      'text-xs',
                      (seoTitle.length || 0) > 60 ? 'text-red-500' : 'text-gray-400',
                    )}
                  >
                    {seoTitle.length}/60
                  </span>
                </div>
                <Input
                  placeholder="Custom title for search engines..."
                  className="mt-1.5"
                  error={errors.seoTitle?.message}
                  {...register('seoTitle')}
                />
                <p className="font-medium mt-1 text-xs text-gray-900">
                  Optimal length: 50-60 characters.
                </p>
              </div>

              {/* Meta Description */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <FieldLabel>Meta Description</FieldLabel>
                  <span
                    className={cn(
                      'text-xs',
                      (seoDescription.length || 0) > 160 ? 'text-red-500' : 'text-gray-400',
                    )}
                  >
                    {seoDescription.length}/160
                  </span>
                </div>
                <Textarea
                  placeholder="Brief description shown in search results..."
                  rows={3}
                  className="mt-1.5"
                  error={errors.seoDescription?.message}
                  {...register('seoDescription')}
                />
                <p className="font-medium mt-1 text-xs text-gray-900">
                  Optimal length: 120-160 characters.
                </p>
              </div>

              {/* Google Preview */}
              <div className="rounded-lg border border-gray-200 bg-white p-3">
                <p className="font-medium text-xs text-gray-900">Google Preview</p>
                <p className="mt-1 text-base font-medium text-blue-700 hover:underline line-clamp-1">
                  {seoTitle || titleValue || 'Post title'}
                </p>
                <p className="font-medium mt-0.5 text-xs text-green-700 line-clamp-1">
                  /blog/{slugValue || 'post-url'}
                </p>
                <p className="font-medium mt-0.5 text-sm text-gray-900 line-clamp-2">
                  {seoDescription || 'No meta description set.'}
                </p>
              </div>

              {/* SEO Analysis Checks */}
              {focusKeyword && seoAnalysis.checks.length > 0 && (
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-900">
                    SEO Analysis
                  </p>
                  <ul className="space-y-1.5">
                    {seoAnalysis.checks.map((check, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs">
                        {check.passed ? (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-600" />
                        ) : (
                          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-500" />
                        )}
                        <span className={check.passed ? 'text-green-700' : 'text-red-600'}>
                          {check.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Media Library Picker Modal */}
      <MediaLibraryPicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={handleMediaSelect}
        selectedUrl={featuredImageUrl}
      />
    </form>
  );
}
