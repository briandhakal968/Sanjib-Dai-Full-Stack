/**
 * FAQ types
 * @module Types/FAQ
 * @description FAQ data structures for the FAQ page and admin panel.
 */

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FAQInput {
  question: string;
  answer: string;
  category?: string;
  order: number;
  isActive: boolean;
}
