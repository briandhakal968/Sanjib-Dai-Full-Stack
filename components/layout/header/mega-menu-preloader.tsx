'use client';

import { useEffect, useState } from 'react';
import { trekService } from '@/services/endpoints/trekking';
import { categoryPageSettingService } from '@/services/endpoints/category-page-setting';
import type { Trek } from '@/types/trek';
import type { CategoryPageSetting } from '@/types/category-page-setting';

type Category = 'trekking' | 'peak-climbing' | 'mountain-biking' | 'wellness-journey' | 'fast-packing-trips' | 'heli-tours' | 'tibet' | 'tibet-trip' | 'tibet-mountain-biking';

const CATEGORIES: Category[] = ['trekking', 'peak-climbing', 'mountain-biking', 'wellness-journey', 'fast-packing-trips', 'heli-tours', 'tibet', 'tibet-trip', 'tibet-mountain-biking'];

/**
 * Splits a top-level "tibet" category into a (category, subCategory) pair
 * the public tour endpoint understands. Used so the preloader can cache
 * tibet-trip and tibet-mountain-biking alongside the other top-level
 * categories without duplicating the API call shape.
 */
function paramsFor(category: Category): { category: string; subCategory?: string } {
  if (category === 'tibet-trip' || category === 'tibet-mountain-biking') {
    return { category: 'tibet', subCategory: category };
  }
  return { category };
}

/**
 * Module-level cache so every consumer of these tours sees the same
 * promise + data. The preloader kicks off the fetch on page load; the
 * mega menu hooks read from the same cache so the data is already
 * available the first time the user hovers.
 */
interface CacheEntry {
  promise: Promise<Trek[]>;
  data?: Trek[];
}

const cache: Record<Category, CacheEntry> = {} as Record<Category, CacheEntry>;

function getOrCreate(category: Category): CacheEntry {
  if (!cache[category]) {
    const params = paramsFor(category);
    const promise = trekService
      .getAll({ ...params, limit: 3 } as Parameters<typeof trekService.getAll>[0])
      .then((res) => res.data?.tours ?? [])
      .catch(() => [] as Trek[]);
    cache[category] = { promise };
    promise.then((data) => {
      cache[category].data = data;
    });
  }
  return cache[category];
}

/**
 * Hook that reads a category's preloaded tours. Returns the cached data
 * immediately if available, otherwise waits for the in-flight promise.
 */
export function usePreloadedTours(category: Category): { tours: Trek[]; loading: boolean } {
  const entry = getOrCreate(category);
  const [tours, setTours] = useState<Trek[]>(entry.data ?? []);
  const [loading, setLoading] = useState<boolean>(!entry.data);

  useEffect(() => {
    if (entry.data) {
      setTours(entry.data);
      setLoading(false);
      return;
    }
    let cancelled = false;
    entry.promise.then((data) => {
      if (!cancelled) {
        setTours(data);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
    // We intentionally don't depend on `entry` — it's stable per category.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  return { tours, loading };
}

/* ──────────────────────────────────────────────────────────────────────
 * All-tours cache (used by the homepage PopularTours section).
 * ────────────────────────────────────────────────────────────────────── */

let allToursEntry: CacheEntry | null = null;

function getOrCreateAllTours(): CacheEntry {
  if (!allToursEntry) {
    const promise = trekService
      .getAll({ limit: 9 })
      .then((res) => res.data?.tours ?? [])
      .catch(() => [] as Trek[]);
    allToursEntry = { promise };
    promise.then((data) => {
      allToursEntry!.data = data;
    });
  }
  return allToursEntry;
}

export function usePreloadedAllTours(): { tours: Trek[]; loading: boolean } {
  const entry = getOrCreateAllTours();
  const [tours, setTours] = useState<Trek[]>(entry.data ?? []);
  const [loading, setLoading] = useState<boolean>(!entry.data);

  useEffect(() => {
    if (entry.data) {
      setTours(entry.data);
      setLoading(false);
      return;
    }
    let cancelled = false;
    entry.promise.then((data) => {
      if (!cancelled) {
        setTours(data);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return { tours, loading };
}

/* ──────────────────────────────────────────────────────────────────────
 * Category page settings cache (used by the Other Trips mega menu for
 * banner images of Wellness Journey / Fast Packing Trips / Heli Tours).
 * ────────────────────────────────────────────────────────────────────── */

interface SettingsCacheEntry {
  promise: Promise<CategoryPageSetting[]>;
  data?: CategoryPageSetting[];
}

let settingsEntry: SettingsCacheEntry | null = null;

function getOrCreateSettings(): SettingsCacheEntry {
  if (!settingsEntry) {
    const promise = categoryPageSettingService
      .getSettings()
      .then((res) => res.data?.data ?? res.data ?? [])
      .catch(() => [] as CategoryPageSetting[]);
    settingsEntry = { promise };
    promise.then((data) => {
      settingsEntry!.data = data;
    });
  }
  return settingsEntry;
}

export function usePreloadedCategorySettings(): {
  settings: CategoryPageSetting[];
  loading: boolean;
} {
  const entry = getOrCreateSettings();
  const [settings, setSettings] = useState<CategoryPageSetting[]>(entry.data ?? []);
  const [loading, setLoading] = useState<boolean>(!entry.data);

  useEffect(() => {
    if (entry.data) {
      setSettings(entry.data);
      setLoading(false);
      return;
    }
    let cancelled = false;
    entry.promise.then((data) => {
      if (!cancelled) {
        setSettings(data);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { settings, loading };
}

/**
 * Preloader that warms the module-level cache on page load. Renders
 * hidden <img> tags for the first tour in each category AND for the
 * category-page-setting banner images so the browser caches them.
 * The API calls fire immediately (not deferred) so the data is
 * available by the time the user scrolls to a below-the-fold section
 * or hovers a mega menu — no loading skeleton, no spinner.
 */
export function MegaMenuPreloader(): React.ReactNode {
  const [imageUrls, setImageUrls] = useState<string[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const collected: string[] = [];
    let cancelled = false;

    // Tour images (trekking, peak-climbing, mountain-biking).
    CATEGORIES.forEach((category) => {
      const entry = getOrCreate(category);
      entry.promise.then((tours) => {
        for (const tour of tours) {
          const url = tour.gallery?.[0]?.url;
          if (url) collected.push(url);
        }
        if (!cancelled) setImageUrls([...collected]);
      });
    });

    // All tours (used by homepage PopularTours section).
    getOrCreateAllTours();

    // Category page-setting banner images (wellness, fast-packing, heli).
    const settingsEntryLocal = getOrCreateSettings();
    settingsEntryLocal.promise.then((settings) => {
      for (const s of settings) {
        if (s.bannerImage) collected.push(s.bannerImage);
      }
      if (!cancelled) setImageUrls([...collected]);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  if (imageUrls.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute h-0 w-0 overflow-hidden"
      style={{ position: 'absolute', clip: 'rect(0 0 0 0)' }}
    >
      {imageUrls.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={`${src}-${i}`} src={src} alt="" width={1} height={1} loading="lazy" decoding="async" fetchPriority="low" />
      ))}
    </div>
  );
}
