/**
 * Dynamic FAQ section from CMS data
 * @module Components/CMS/DynamicFAQ
 * @description Renders FAQ items from CMS with accordion behavior,
 * category filtering, and client-side search functionality.
 */

'use client';

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { PageSection } from '@/types/cms';
import { Accordion, AccordionItem, type AccordionItem as AccordionItemType } from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { LoadingState } from '@/components/ui/loading-state';
import { ErrorState } from '@/components/ui/error-state';
import { EmptyState } from '@/components/ui/empty-state';
import { Search, HelpCircle, Filter } from 'lucide-react';

export interface FAQItem {
  /** Unique identifier */
  id: string;
  /** FAQ question */
  question: string;
  /** FAQ answer (HTML or plain text) */
  answer: string;
  /** Optional category for grouping */
  category?: string;
}

export interface DynamicFAQProps {
  /** @description FAQ section data from CMS */
  section: PageSection | null;
  /** @description Parsed FAQ items (if not embedded in section) */
  faqs?: FAQItem[];
  /** @description Whether data is loading */
  isLoading?: boolean;
  /** @description Error object if data fetch failed */
  error?: Error | null;
  /** @description Additional class names */
  className?: string;
}

/** Parses FAQ items from a CMS section's settings or content. */
function extractFAQs(section: PageSection | null): FAQItem[] {
  if (!section) return [];
  try {
    const parsed = JSON.parse(section.content);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // content is plain text
  }
  return [];
}

/** Extracts unique categories from FAQ items. */
function extractCategories(faqs: FAQItem[]): string[] {
  const cats = new Set<string>();
  faqs.forEach((faq) => {
    if (faq.category) cats.add(faq.category);
  });
  return Array.from(cats).sort();
}

/**
 * Dynamic FAQ component with accordion layout, category filtering,
 * and search functionality.
 */
export function DynamicFAQ({
  section,
  faqs: faqsProp,
  isLoading = false,
  error = null,
  className,
}: DynamicFAQProps): ReactNode {
  const extractedFAQs = useMemo(() => extractFAQs(section), [section]);
  const faqs = faqsProp ?? extractedFAQs;
  const categories = useMemo(() => extractCategories(faqs), [faqs]);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredFAQs = useMemo(() => {
    let result = faqs;

    if (activeCategory) {
      result = result.filter((faq) => faq.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (faq) =>
          faq.question.toLowerCase().includes(query) ||
          faq.answer.toLowerCase().includes(query),
      );
    }

    return result;
  }, [faqs, activeCategory, searchQuery]);

  const accordionItems: AccordionItemType[] = useMemo(
    () =>
      filteredFAQs.map((faq) => ({
        value: faq.id,
        trigger: faq.question,
        children: <div className="prose prose-sm max-w-none text-gray-600" dangerouslySetInnerHTML={{ __html: faq.answer }} />,
      })),
    [filteredFAQs],
  );

  const handleClearSearch = useCallback((): void => {
    setSearchQuery('');
  }, []);

  if (isLoading) {
    return (
      <div className={cn('space-y-4', className)}>
        <LoadingState variant="skeleton" skeletonType="text" skeletonCount={3} />
      </div>
    );
  }

  if (error) {
    return <ErrorState message="Failed to load FAQ data." error={error} className={className} />;
  }

  if (faqs.length === 0) {
    return (
      <EmptyState
        icon={<HelpCircle className="h-12 w-12" />}
        title="No FAQs available"
        description="There are no frequently asked questions available at this time."
        className={className}
      />
    );
  }

  return (
    <div className={cn('space-y-6', className)}>
      {/* Search */}
      <div className="mx-auto max-w-md">
        <Input
          id="faq-search"
          type="search"
          placeholder="Search FAQs..."
          leftIcon={<Search className="h-4 w-4" />}
          clearable
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onClear={handleClearSearch}
          aria-label="Search frequently asked questions"
        />
      </div>

      {/* Category filters */}
      {categories.length > 0 && (
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="FAQ category filter">
          <Filter className="h-4 w-4 text-gray-400" aria-hidden="true" />
          <button
            type="button"
            onClick={() => setActiveCategory(null)}
            className={cn(
              'rounded-full px-3 py-1 text-sm font-medium transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
              activeCategory === null
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
            )}
            aria-pressed={activeCategory === null}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'rounded-full px-3 py-1 text-sm font-medium transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
                activeCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
              )}
              aria-pressed={activeCategory === cat}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Results count */}
      <p className="font-medium text-sm text-gray-500" role="status" aria-live="polite">
        {filteredFAQs.length} FAQ{filteredFAQs.length !== 1 ? 's' : ''} found
      </p>

      {/* FAQ accordion */}
      {filteredFAQs.length > 0 ? (
        <Accordion type="single" collapsible variant="default">
          {accordionItems.map((item) => (
            <AccordionItem key={item.value} item={item} />
          ))}
        </Accordion>
      ) : (
        <EmptyState
          icon={<Search className="h-10 w-10" />}
          title="No matching FAQs"
          description={`No results found for "${searchQuery}". Try a different search term.`}
          size="sm"
        />
      )}
    </div>
  );
}
