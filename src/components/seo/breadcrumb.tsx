/**
 * SEO breadcrumb component with JSON-LD
 * @module Components/SEO/Breadcrumb
 * @description Renders visual breadcrumb navigation and injects
 * BreadcrumbList JSON-LD structured data for search engines.
 * Uses the Breadcrumb UI component from the design system.
 */

'use client';

import { type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { BreadcrumbItem } from '@/types/seo';
import { Breadcrumb as BreadcrumbUI } from '@/components/ui/breadcrumb';
import { SchemaMarkup } from './schema-markup';

export interface BreadcrumbSEOProps {
  /** @description Array of breadcrumb items */
  items: BreadcrumbItem[];
  /** @description Additional class names */
  className?: string;
  /** @description Custom separator icon */
  separator?: ReactNode;
  /** @description Show home icon on first item */
  showHomeIcon?: boolean;
  /** @description Max items before collapsing on mobile */
  maxItems?: number;
}

/**
 * SEO breadcrumb component that renders both the visual breadcrumb
 * navigation (using the design system Breadcrumb UI) and the
 * BreadcrumbList JSON-LD structured data for search engines.
 *
 * @example
 * <BreadcrumbSEO
 *   items={[
 *     { label: "Home", href: "/" },
 *     { label: "Blog", href: "/blog" },
 *     { label: "Article Title" },
 *   ]}
 * />
 */
export function BreadcrumbSEO({
  items,
  className,
  separator,
  showHomeIcon = true,
  maxItems = 2,
}: BreadcrumbSEOProps): ReactNode {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: item.href } : {}),
    })),
  };

  return (
    <div className={cn('', className)}>
      <BreadcrumbUI
        items={items}
        separator={separator}
        showHomeIcon={showHomeIcon}
        maxItems={maxItems}
      />
      <SchemaMarkup schema={breadcrumbSchema} />
    </div>
  );
}
