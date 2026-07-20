/**
 * Admin CMS page create/edit form
 * @module Components/Admin/PageForm
 * @description Form for managing CMS pages in the admin panel.
 * Similar layout to BlogPostForm: title + slug + content editor in main column,
 * banner image picker + status in the sidebar.
 */

'use client';

import type { JSX } from 'react';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod/v4';
import { adminService, type AdminPageInput } from '@/services/endpoints/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { TiptapEditor } from '@/components/ui/tiptap-editor';
import { MediaLibraryPicker } from '@/components/admin/media-library-picker';
import { SectionType } from '@/types/cms';
import type { DynamicPage, PageSection } from '@/types/cms';
import type { MediaItem } from '@/types/media';
import {
  Image as ImageIcon,
  Globe,
  Save,
  ArrowLeft,
  Search,
  Library,
  FileText,
  Layout,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { cn } from '@/lib/cn';

const pageSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  slug: z.string().min(1, 'Slug is required'),
  status: z.enum(['draft', 'published']),
  bannerImageUrl: z.string().optional(),
  bannerImageAlt: z.string().optional(),
  contentHtml: z.string().min(1, 'Content is required'),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  focusKeyword: z.string().optional(),
});

type PageFormData = z.infer<typeof pageSchema>;

interface PageFormProps {
  page?: DynamicPage;
}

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

const DEFAULT_SECTIONS: PageSection[] = [
  {
    id: 'section-text-1',
    type: SectionType.TEXT,
    content: '<p>Start writing the page content here…</p>',
  },
];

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

/**
 * Build a list of page sections from a stored page. If a page has no sections
 * (or only the legacy default empty text), a single TEXT section is added so
 * the editor always has something to work with.
 */
function ensureSections(page?: DynamicPage): PageSection[] {
  if (!page || !Array.isArray(page.content) || page.content.length === 0) {
    return DEFAULT_SECTIONS;
  }
  return page.content;
}

/**
 * Convert the first TEXT section into HTML for the Tiptap editor. If no TEXT
 * section exists, fall back to an empty paragraph.
 */
function sectionsToHtml(sections: PageSection[]): string {
  const textSection = sections.find((s) => s.type === SectionType.TEXT);
  if (textSection) return textSection.content;
  return sections.length > 0
    ? `<p>${sections.map((s) => s.title ?? s.content ?? '').join('</p><p>')}</p>`
    : '<p></p>';
}

function htmlToSections(html: string, existing: PageSection[]): PageSection[] {
  const textSection = existing.find((s) => s.type === SectionType.TEXT);
  if (textSection) {
    return existing.map((s) =>
      s.id === textSection.id ? { ...s, content: html } : s
    );
  }
  return [
    {
      id: `section-text-${Date.now()}`,
      type: SectionType.TEXT,
      content: html,
    },
  ];
}

export function PageForm({ page }: PageFormProps): JSX.Element {
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const slugManuallyEdited = useRef(false);

  // Contact-specific fields have been removed. The contact page is now
  // managed via hardcoded data in the frontend /contact page.

  const initialSections = ensureSections(page);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<PageFormData>({
    resolver: zodResolver(pageSchema),
    defaultValues: page
      ? {
          title: page.title,
          slug: page.slug,
          status: page.status,
          bannerImageUrl: page.bannerImage?.url ?? '',
          bannerImageAlt: page.bannerImage?.alt ?? '',
          contentHtml: sectionsToHtml(initialSections),
          seoTitle: page.seo?.title ?? '',
          seoDescription: page.seo?.description ?? '',
          focusKeyword: '',
        }
      : {
          title: '',
          slug: '',
          status: 'draft',
          bannerImageUrl: '',
          bannerImageAlt: '',
          contentHtml: sectionsToHtml(DEFAULT_SECTIONS),
          seoTitle: '',
          seoDescription: '',
          focusKeyword: '',
        },
  });

  const slugValue = watch('slug');
  const titleValue = watch('title');
  const contentHtml = watch('contentHtml');
  const bannerImageUrl = watch('bannerImageUrl') ?? '';
  const bannerImageAlt = watch('bannerImageAlt') ?? '';
  const seoTitle = watch('seoTitle') ?? '';
  const seoDescription = watch('seoDescription') ?? '';
  const focusKeyword = watch('focusKeyword') ?? '';

  const seoAnalysis = analyzeSeo(focusKeyword, titleValue, slugValue, contentHtml, seoDescription);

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

  useEffect(() => {
    if (page) {
      const sections = ensureSections(page);
      // Mark slug as manually edited for existing pages so the auto-slug
      // generator doesn't overwrite a valid existing slug.
      slugManuallyEdited.current = true;
      reset({
        title: page.title,
        slug: page.slug,
        status: page.status,
        bannerImageUrl: page.bannerImage?.url ?? '',
        bannerImageAlt: page.bannerImage?.alt ?? '',
        contentHtml: sectionsToHtml(sections),
        seoTitle: page.seo?.title ?? '',
        seoDescription: page.seo?.description ?? '',
        focusKeyword: '',
      });
    }
  }, [page, reset]);

  const handleMediaSelect = (item: MediaItem): void => {
    setSelectedMedia(item);
    setValue('bannerImageUrl', item.path, { shouldValidate: true });
    if (item.originalName && !bannerImageAlt) {
      setValue('bannerImageAlt', item.originalName, { shouldValidate: true });
    }
  };

  const handleRemoveBanner = (): void => {
    setSelectedMedia(null);
    setValue('bannerImageUrl', '', { shouldValidate: true });
    setValue('bannerImageAlt', '', { shouldValidate: true });
  };

  const onSubmit = async (data: PageFormData): Promise<void> => {
    setSubmitError(null);
    setSubmitting(true);

    const existingSections = ensureSections(page);
    const sections = htmlToSections(data.contentHtml, existingSections);

    const payload: AdminPageInput = {
      title: data.title,
      slug: data.slug,
      content: sections,
      bannerImage: data.bannerImageUrl
        ? {
            url: data.bannerImageUrl,
            alt: data.bannerImageAlt || data.title,
            type: 'image',
          }
        : null,
      seo: {
        title: data.seoTitle || data.title,
        description: data.seoDescription || '',
        keywords: data.focusKeyword ? [data.focusKeyword] : [],
      },
      status: data.status,
    };

    try {
      // Save the page record
      if (page) {
        await adminService.updatePage(page.slug, payload);
      } else {
        await adminService.createPage(payload);
      }

      router.push('/admin/pages');
    } catch (err: unknown) {
      let message = 'Failed to save page.';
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

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {submitError && (
        <div
          className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          role="alert"
        >
          {submitError}
        </div>
      )}

      {/* Back to Pages — above the title */}
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => router.push('/admin/pages')}
        >
          <ArrowLeft className="mr-1.5 h-4 w-4" />
          Back to Pages
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_400px]">
        {/* Main column */}
        <div className="min-w-0 space-y-6">
          {/* Title box */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <FieldLabel>Page Title</FieldLabel>
            <textarea
              {...register('title')}
              placeholder="Enter page title..."
              rows={1}
              className="mt-1.5 w-full resize-none field-sizing-content overflow-hidden rounded-lg border border-gray-500 bg-white px-3 py-2.5 text-2xl font-extrabold leading-tight text-gray-950 placeholder:text-navy focus:border-gray-300 focus:outline-none focus:ring-1 focus:ring-text"
            />
            {errors.title && <p className="font-medium mt-1 text-xs text-red-500">{errors.title.message}</p>}

            {/* Permalink */}
            <div className="mt-3 flex flex-wrap items-start gap-x-2 gap-y-1 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-900">
              <Globe className="mt-1.5 h-3.5 w-3.5 shrink-0" />
              <span className="shrink-0 pt-1.5 font-medium text-gray-900">/</span>
              <textarea
                {...register('slug', {
                  onChange: () => {
                    slugManuallyEdited.current = true;
                  },
                })}
                placeholder="page-url-slug"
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
                content={contentHtml}
                onChange={(html) => setValue('contentHtml', html, { shouldValidate: true })}
                 error={errors.contentHtml?.message}
               />
             </div>
           </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Actions Box — Update/Publish + Cancel */}
          <MetaBox title="Actions" icon={Save}>
            <div className="flex gap-2">
              <Button
                type="submit"
                variant="primary"
                disabled={submitting}
                loading={submitting}
                className="w-[75%]"
              >
                <Save className="mr-1.5 h-4 w-4" />
                {page ? 'Update' : 'Publish'}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => router.push('/admin/pages')}
                disabled={submitting}
                className="w-[20%]"
              >
                Cancel
              </Button>
            </div>
          </MetaBox>

          {/* Status Box */}
          <MetaBox title="Status" icon={FileText}>
            <select
              {...register('status')}
              className="w-full rounded-lg border-2 border-gray-500 bg-white px-3 py-2.5 text-sm text-gray-950 focus:border-gray-300 focus:outline-none focus:ring-1 focus:ring-text"
            >
              <option value="draft" className="text-gray-950">Draft</option>
              <option value="published" className="text-gray-950">Published</option>
            </select>
          </MetaBox>

          {/* Banner Image Box */}
          <MetaBox title="Banner Image" icon={ImageIcon}>
            {bannerImageUrl ? (
              <div className="space-y-3">
                <div className="relative aspect-video overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={bannerImageUrl}
                    alt={bannerImageAlt || 'Banner image'}
                    className="h-full w-full object-cover"
                  />
                </div>
                <Input
                  label="Alt Text"
                  placeholder="Describe this banner image..."
                  error={errors.bannerImageAlt?.message}
                  {...register('bannerImageAlt')}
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
                    onClick={handleRemoveBanner}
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
              </div>
            )}
            <input type="hidden" {...register('bannerImageUrl')} />
          </MetaBox>

          {/* SEO Box */}
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4 text-text" aria-hidden="true" />
                <h3 className="text-sm font-bold text-navy">SEO Analysis</h3>
              </div>
            </div>
            <div className="space-y-4 p-5">
              <div>
                <FieldLabel>
                  <span className="flex items-center gap-1.5">
                    <Search className="h-3.5 w-3.5" />
                    Focus Keyword
                  </span>
                </FieldLabel>
                <Input
                  placeholder="e.g. trekking in nepal"
                  className="mt-1.5"
                  error={errors.focusKeyword?.message}
                  {...register('focusKeyword')}
                />
                <p className="font-medium mt-1 text-xs text-gray-900">
                  The main keyword you want this page to rank for in search engines.
                </p>
              </div>
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <FieldLabel>SEO Title</FieldLabel>
                  <span
                    className={cn(
                      'text-xs',
                      (seoTitle.length || 0) > 60 ? 'text-red-500' : 'text-gray-500',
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
                <p className="font-medium mt-1 text-xs text-gray-900">Optimal length: 50-60 characters.</p>
              </div>
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <FieldLabel>Meta Description</FieldLabel>
                  <span
                    className={cn(
                      'text-xs',
                      (seoDescription.length || 0) > 160 ? 'text-red-500' : 'text-gray-500',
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
                <p className="font-medium mt-1 text-xs text-gray-900">Optimal length: 120-160 characters.</p>
              </div>
              <div className="rounded-lg border border-gray-200 bg-white p-3">
                <p className="font-medium text-xs text-gray-900">Google Preview</p>
                <p className="mt-1 text-base font-medium text-blue-700 line-clamp-1">
                  {seoTitle || titleValue || 'Page title'}
                </p>
                <p className="font-medium mt-0.5 text-xs text-green-700 line-clamp-1">/{slugValue || 'page-url'}</p>
                <p className="font-medium mt-0.5 text-sm text-gray-900 line-clamp-2">
                  {seoDescription || 'No meta description set.'}
                </p>
              </div>

              {/* SEO Analysis Checks */}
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
            </div>
          </div>
        </div>
      </div>

      <MediaLibraryPicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={handleMediaSelect}
      />
    </form>
  );
}
