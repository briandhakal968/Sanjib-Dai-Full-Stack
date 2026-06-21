/**
 * Media Library Picker
 * @module Components/Admin/MediaLibraryPicker
 * @description Modal for selecting an image from the media library.
 * Includes search, folder filtering, and image grid.
 */

'use client';

import { useCallback, useEffect, useState } from 'react';
import type { JSX } from 'react';
import Image from 'next/image';
import { mediaService } from '@/services/endpoints/media';
import { Input } from '@/components/ui/input';
import { Search, X, Upload, ImageIcon, Check } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { MediaItem } from '@/types/media';

interface MediaLibraryPickerProps {
  /** Whether the picker is open */
  open: boolean;
  /** Callback when picker should close */
  onClose: () => void;
  /** Callback when an image is selected */
  onSelect: (item: MediaItem) => void;
  /** Currently selected media URL (to highlight) */
  selectedUrl?: string;
  /** Allow uploading new files from the picker */
  allowUpload?: boolean;
}

export function MediaLibraryPicker({
  open,
  onClose,
  onSelect,
  selectedUrl,
  allowUpload = true,
}: MediaLibraryPickerProps): JSX.Element | null {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [activeItem, setActiveItem] = useState<MediaItem | null>(null);
  const [altText, setAltText] = useState('');
  const [uploading, setUploading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await mediaService.list({
        folder: 'images',
        search,
        limit: 48,
      });
      setItems(response.data ?? []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    if (open) {
      void load();
    }
  }, [open, load]);

  // When user clicks an image, open the detail panel
  useEffect(() => {
    if (activeItem) {
      setAltText(activeItem.originalName ?? activeItem.filename);
    } else {
      setAltText('');
    }
  }, [activeItem]);

  if (!open) return null;

  const handleSelect = () => {
    if (activeItem) {
      onSelect({ ...activeItem, originalName: altText || activeItem.originalName });
      onClose();
    }
  };

  const handleUpload = async (file: File) => {
    setUploading(true);
    try {
      const response = await mediaService.upload(file, 'images');
      const newItem = response.data;
      if (newItem) {
        setActiveItem(newItem);
        setItems((prev) => [newItem, ...prev]);
      }
    } catch {
      // ignore
    } finally {
      setUploading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex h-[90vh] w-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Image grid */}
        <div className="flex flex-1 flex-col border-r border-gray-200">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Media Library</h2>
              <p className="text-xs text-gray-500">Select an image or upload a new one</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50 text-red-500 transition-colors hover:bg-red-100 hover:text-red-700"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Search + Upload */}
          <div className="flex items-center gap-3 border-b border-gray-200 px-6 py-3">
            <div className="flex-1">
              <Input
                placeholder="Search images..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                leftIcon={<Search className="h-4 w-4" />}
              />
            </div>
            {allowUpload && (
              <label
                className={cn(
                  'inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-navy-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-navy-800',
                  uploading && 'pointer-events-none opacity-50',
                )}
              >
                <Upload className="h-4 w-4" />
                {uploading ? 'Uploading...' : 'Upload'}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void handleUpload(file);
                    e.target.value = '';
                  }}
                />
              </label>
            )}
          </div>

          {/* Grid */}
          <div className="flex-1 overflow-y-auto p-4">
            {loading ? (
              <div className="flex h-full items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-navy-900" />
                  <span className="text-sm text-gray-500">Loading...</span>
                </div>
              </div>
            ) : items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <ImageIcon className="h-12 w-12 text-gray-300" />
                <p className="mt-3 text-sm font-medium text-gray-500">No images found</p>
                <p className="text-xs text-gray-400">Upload a new image to get started</p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
                {items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveItem(item)}
                    className={cn(
                      'group relative aspect-square overflow-hidden rounded-lg border-2 transition-all',
                      activeItem?.id === item.id || (!activeItem && selectedUrl === item.path)
                        ? 'border-navy-600 ring-2 ring-navy-200'
                        : 'border-transparent hover:border-gray-300',
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.path}
                      alt={item.originalName ?? item.filename}
                      className="h-full w-full object-cover"
                    />
                    {(activeItem?.id === item.id || (!activeItem && selectedUrl === item.path)) && (
                      <div className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-navy-600 text-white">
                        <Check className="h-3.5 w-3.5" />
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                      <p className="truncate text-xs font-medium text-white">
                        {item.originalName ?? item.filename}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Selected image details */}
        <div className="flex w-80 flex-col bg-gray-50">
          <div className="border-b border-gray-200 px-5 py-4">
            <h3 className="text-sm font-bold text-navy-900">Image Details</h3>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            {activeItem ? (
              <div className="space-y-4">
                {/* Preview */}
                <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeItem.path}
                    alt={altText || activeItem.originalName || ''}
                    className="h-48 w-full object-cover"
                  />
                </div>

                {/* Filename */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-700">
                    Filename
                  </label>
                  <p className="text-sm text-gray-900">{activeItem.filename}</p>
                </div>

                {/* Alt Text */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-700">
                    Alt Text
                  </label>
                  <textarea
                    value={altText}
                    onChange={(e) => setAltText(e.target.value)}
                    rows={3}
                    placeholder="Describe this image for accessibility and SEO..."
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-950 focus:border-navy-500 focus:outline-none focus:ring-1 focus:ring-navy-500"
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    Alt text helps search engines and screen readers understand the image.
                  </p>
                </div>

                {/* URL */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-700">
                    URL
                  </label>
                  <p className="break-all rounded-lg border border-gray-200 bg-white p-2 text-xs text-gray-600">
                    {activeItem.path}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <ImageIcon className="h-10 w-10 text-gray-300" />
                <p className="mt-3 text-sm font-medium text-gray-500">No image selected</p>
                <p className="text-xs text-gray-400">Click an image to view details</p>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 border-t border-gray-200 bg-white p-4">
            <Button variant="outline" size="sm" className="flex-1" onClick={onClose} type="button">
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              className="flex-1"
              onClick={handleSelect}
              disabled={!activeItem}
              type="button"
            >
              Select Image
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Re-export Button for convenience
import { Button } from '@/components/ui/button';
