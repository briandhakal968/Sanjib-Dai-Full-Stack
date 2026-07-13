/**
 * Category page settings type
 * @module Types/CategoryPageSetting
 * @description Per-category listing page hero settings stored in the
 *              `category_page_settings` table and managed from the admin
 *              panel. Currently used for the trekking, peak-climbing, and
 *              mountain-biking listing pages.
 */

export type TourCategory = 'trekking' | 'peak-climbing' | 'mountain-biking' | 'wellness-journey' | 'fast-packing-trips' | 'heli-tours' | 'tibet';

export interface CategoryPageSetting {
  category: TourCategory;
  bannerImage: string | null;
  bannerAlt: string | null;
  updatedAt?: string | null;
}

export interface CategoryPageSettingInput {
  bannerImage?: string | null;
  bannerAlt?: string | null;
}
