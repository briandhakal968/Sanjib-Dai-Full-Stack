/**
 * JSON-LD schema markup injection component
 * @module Components/SEO/SchemaMarkup
 * @description Injects structured data as JSON-LD script tags into the document head.
 * Accepts any Schema.org-compatible JSON object.
 */

import { type ReactNode } from 'react';

export interface SchemaMarkupProps {
  /** @description The JSON-LD structured data object or array of objects */
  schema: Record<string, unknown> | Record<string, unknown>[];
  /** @description Additional class names (applied to script tag) */
  className?: string;
}

/**
 * Injects JSON-LD structured data into the page via a script tag
 * with type="application/ld+json". Accepts a single schema object
 * or an array of schema objects.
 *
 * @example
 * <SchemaMarkup schema={{
 *   "@context": "https://schema.org",
 *   "@type": "Article",
 *   headline: "My Article",
 * }}
 * />
 */
export function SchemaMarkup({
  schema,
  className,
}: SchemaMarkupProps): ReactNode {
  const schemas = Array.isArray(schema) ? schema : [schema];

  return (
    <>
      {schemas.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          className={className}
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(item),
          }}
        />
      ))}
    </>
  );
}
