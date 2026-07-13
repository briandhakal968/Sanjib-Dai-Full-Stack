/**
 * Region type definitions
 * @module Types/Region
 * @description Region data structures managed from the admin panel
 * and displayed on the public trekking pages.
 */

export interface Region {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  imageUrl?: string | null;
  description: string;
  shortDescription: string;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface RegionInput {
  name: string;
  slug?: string;
  image?: string;
  imageUrl?: string;
  description?: string;
  shortDescription?: string;
  order?: number;
  isActive?: boolean;
}
