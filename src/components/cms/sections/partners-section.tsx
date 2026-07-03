/**
 * Partners section component for CMS pages
 * @module Components/CMS/Sections/PartnersSection
 */

import { type ReactNode } from 'react';
import type { PageSection } from '@/types/cms';

export interface PartnersSectionProps {
  section: PageSection;
}

interface Partner {
  name: string;
  logo: string;
  url?: string;
}

export default function PartnersSection({ section }: PartnersSectionProps): ReactNode {
  let partners: Partner[] = [];
  try {
    partners = JSON.parse(section.content);
    if (!Array.isArray(partners)) partners = [];
  } catch {
    partners = [];
  }

  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {section.title && (
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">{section.title}</h2>
        )}
        {partners.length > 0 ? (
          <div className="flex flex-wrap items-center justify-center gap-8">
            {partners.map((partner, i) => (
              <div key={i} className="flex items-center justify-center">
                {partner.url ? (
                  <a href={partner.url} target="_blank" rel="noopener noreferrer" aria-label={partner.name}>
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="h-12 object-contain opacity-60 grayscale transition-all hover:opacity-100 hover:grayscale-0"
                    />
                  </a>
                ) : (
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="h-12 object-contain opacity-60 grayscale"
                  />
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="font-medium text-center text-gray-400">No partners configured</p>
        )}
      </div>
    </section>
  );
}
