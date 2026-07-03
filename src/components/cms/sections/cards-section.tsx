/**
 * Cards section component for CMS pages
 * @module Components/CMS/Sections/CardsSection
 */

import { type ReactNode } from 'react';
import type { PageSection } from '@/types/cms';
import { Card, CardContent } from '@/components/ui/card';

export interface CardsSectionProps {
  section: PageSection;
}

interface CardItem {
  title: string;
  description: string;
  icon?: string;
}

export default function CardsSection({ section }: CardsSectionProps): ReactNode {
  let cards: CardItem[] = [];
  try {
    cards = JSON.parse(section.content);
    if (!Array.isArray(cards)) cards = [];
  } catch {
    cards = [];
  }

  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {section.title && (
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-900 sm:text-3xl">{section.title}</h2>
        )}
        {cards.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card, i) => (
              <Card key={i} variant="interactive" padding="lg">
                <CardContent>
                  <h3 className="text-lg font-semibold text-gray-900">{card.title}</h3>
                  <p className="font-medium mt-2 text-sm text-gray-600">{card.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="font-medium text-center text-gray-400">No cards configured</p>
        )}
      </div>
    </section>
  );
}
