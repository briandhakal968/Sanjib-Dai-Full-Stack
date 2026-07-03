/**
 * Category hero banner editor
 * @module Components/Admin/CategoryHeroBanner
 * @description Small inline editor used on the trekking, peak-climbing and
 *              mountain-biking admin pages. Lets the admin pick a hero
 *              background image from the media library and saves it to the
 *              backend via adminService.updateCategoryPageSetting.
 */

'use client';

import { useEffect, useState, type JSX } from 'react';
import { ImageIcon, Pencil, Loader2 } from 'lucide-react';
import { adminService } from '@/services/endpoints/admin';
import { Button } from '@/components/ui/button';
import { MediaLibraryPicker } from '@/components/admin/media-library-picker';
import type { TourCategory } from '@/types/category-page-setting';

interface CategoryHeroBannerProps {
  category: TourCategory;
  title: string;
  defaultImage: string;
}

export function CategoryHeroBanner({
  category,
  title,
  defaultImage,
}: CategoryHeroBannerProps): JSX.Element {
  const [bannerImage, setBannerImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load(): Promise<void> {
      try {
        const response = await adminService.getCategoryPageSettings();
        if (cancelled) return;
        const row = response.data?.find((s) => s.category === category);
        setBannerImage(row?.bannerImage ?? null);
      } catch {
        // ignore — fall back to default
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [category]);

  async function handleSelect(path: string): Promise<void> {
    setSaving(true);
    setError(null);
    try {
      await adminService.updateCategoryPageSetting(category, {
        bannerImage: path,
        bannerAlt: title,
      });
      setBannerImage(path);
      setPickerOpen(false);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save hero banner.');
    } finally {
      setSaving(false);
    }
  }

  const preview = bannerImage ?? defaultImage;

  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-3">
        <div className="flex items-center gap-2">
          <ImageIcon className="h-4 w-4 text-text" />
          <h2 className="text-sm font-bold text-navy">Hero Banner</h2>
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setPickerOpen(true)}
          disabled={saving}
        >
          {saving ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Pencil className="h-3.5 w-3.5" />
          )}
          {bannerImage ? 'Change banner' : 'Set banner'}
        </Button>
      </div>
      <div className="relative h-40 w-full bg-gray-100">
        {loading ? (
          <div className="flex h-full items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-text" />
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={preview}
            alt={`${title} hero banner`}
            className="h-full w-full object-cover"
          />
        )}
      </div>
      {error && (
        <p className="border-t border-red-200 bg-red-50 px-5 py-2 text-xs text-red-700">
          {error}
        </p>
      )}
      <MediaLibraryPicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={(item) => void handleSelect(item.path)}
        selectedUrl={bannerImage ?? undefined}
        folder="images"
      />
    </section>
  );
}
