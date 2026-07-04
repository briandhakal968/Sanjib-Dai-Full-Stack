/**
 * Media Library Picker
 * @module Components/Admin/MediaLibraryPicker
 * @description Modal for selecting an image from the media library.
 */

'use client';

import { useCallback, useEffect, useState } from 'react';
import type { JSX } from 'react';
import { mediaService } from '@/services/endpoints/media';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X, Upload, ImageIcon, Check, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';
import { resolveMediaUrl } from '@/lib/utils';
import type { MediaItem } from '@/types/media';

interface MediaLibraryPickerProps {
  open: boolean;
  onClose: () => void;
  onSelect: (item: MediaItem) => void;
  selectedUrl?: string;
  allowUpload?: boolean;
  folder?: 'images' | 'videos' | 'audios';
  pageSize?: number;
}

export function MediaLibraryPicker({
  open,
  onClose,
  onSelect,
  selectedUrl,
  allowUpload = true,
  folder = 'images',
  pageSize = 24,
}: MediaLibraryPickerProps): JSX.Element | null {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [activeItem, setActiveItem] = useState<MediaItem | null>(null);
  const [altText, setAltText] = useState('');
  const [uploading, setUploading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [refreshKey, setRefreshKey] = useState(0);

  const load = useCallback(
    async (pageNum: number = 1) => {
      setLoading(true);
      try {
        const response = await mediaService.list({
          folder,
          search,
          page: pageNum,
          limit: pageSize,
        });
        const data = response.data?.data ?? [];
        const meta = response.data?.meta;
        setItems(data);
        if (meta) {
          setTotalPages(meta.totalPages ?? 1);
          setTotal(meta.total ?? 0);
        }
      } catch {
        setItems([]);
      } finally {
        setLoading(false);
      }
    },
    [folder, search, pageSize],
  );

  // Load when opened, when page changes, or when refresh is triggered
  useEffect(() => {
    if (open) {
      void load(page);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, page, refreshKey]);

  // Reset to page 1 when search changes
  useEffect(() => {
    if (search !== '') {
      setPage(1);
    }
  }, [search]);

  // Sync alt text with selected item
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

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      for (const file of Array.from(files).slice(0, 20)) {
        try {
          await mediaService.upload(file, folder);
        } catch {
          // ignore per-file errors
        }
      }
      // After all uploads complete, re-fetch the list from the server.
      // Bump refreshKey to force the load effect to run even if page/search
      // haven't changed.
      setPage(1);
      setRefreshKey((k) => k + 1);
    } finally {
      setUploading(false);
      e.target.value = '';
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
          <div className="flex items-center justify-between gap-3 border-b border-gray-200 px-6 py-4">
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-navy">Media Library</h2>
              <p className="font-medium text-xs text-gray-900">
                {total > 0
                  ? `${total} ${total === 1 ? 'image' : 'images'}`
                  : 'Select an image or upload a new one'}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {allowUpload && (
                <label
                  className={cn(
                    'inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-yellow px-4 text-sm font-semibold text-white transition-colors hover:bg-yellow/90',
                    uploading && 'pointer-events-none opacity-50',
                  )}
                >
                  {uploading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Upload className="h-4 w-4" />
                  )}
                  {uploading ? 'Uploading...' : 'Upload'}
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={handleUpload}
                  />
                </label>
              )}
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50 text-red-500 transition-colors hover:bg-red-100 hover:text-red-700"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="flex items-center gap-3 border-b border-gray-200 px-6 py-3">
            <div className="flex-1">
              <Input
                placeholder="Search images by name..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    setSearch(searchInput.trim());
                  }
                }}
                leftIcon={<Search className="h-4 w-4" />}
              />
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={loading}
              onClick={() => setSearch(searchInput.trim())}
            >
              Search
            </Button>
            {search && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchInput('');
                  setSearch('');
                }}
              >
                Clear
              </Button>
            )}
          </div>

          {/* Grid */}
          <div className="flex-1 overflow-y-auto p-4">
            {loading ? (
              <div className="flex h-full items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-text" />
                  <span className="text-sm text-gray-900">Loading...</span>
                </div>
              </div>
            ) : items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <ImageIcon className="h-12 w-12 text-text" />
                <p className="mt-3 text-sm font-medium text-gray-900">
                  {search ? 'No images match your search' : 'No images found'}
                </p>
                <p className="font-medium text-xs text-text">Upload a new image to get started</p>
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
                        ? 'border-gray-300 ring-2 ring-text'
                        : 'border-transparent hover:border-gray-300',
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={resolveMediaUrl(item.path)}
                      alt={item.originalName ?? item.filename}
                      className="h-full w-full object-cover"
                    />
                    {(activeItem?.id === item.id || (!activeItem && selectedUrl === item.path)) && (
                      <div className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white text-white">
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

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-gray-200 bg-gray-50 px-6 py-3">
              <p className="font-medium text-xs text-gray-900">
                Page {page} of {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1 || loading}
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages || loading}
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Selected image details */}
        <div className="flex w-80 flex-col bg-gray-50">
          <div className="border-b border-gray-200 px-5 py-4">
            <h3 className="text-sm font-bold text-navy">Image Details</h3>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            {activeItem ? (
              <div className="space-y-4">
                {/* Preview */}
                <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={resolveMediaUrl(activeItem.path)}
                    alt={altText || activeItem.originalName || ''}
                    className="h-48 w-full object-cover"
                  />
                </div>

                {/* Filename */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-900">
                    Filename
                  </label>
                  <p className="font-medium text-sm text-gray-900">{activeItem.filename}</p>
                </div>

                {/* Alt Text */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-900">
                    Alt Text
                  </label>
                  <textarea
                    value={altText}
                    onChange={(e) => setAltText(e.target.value)}
                    rows={3}
                    placeholder="Describe this image for accessibility and SEO..."
                    className="w-full rounded-lg border border-gray-500 bg-white px-3 py-2 text-sm text-gray-950 focus:border-gray-300 focus:outline-none focus:ring-1 focus:ring-text"
                  />
                  <p className="font-medium mt-1 text-xs text-gray-900">
                    Alt text helps search engines and screen readers understand the image.
                  </p>
                </div>

                {/* URL */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-900">
                    URL
                  </label>
                  <p className="font-medium break-all rounded-lg border border-gray-200 bg-white p-2 text-xs text-gray-900">
                    {activeItem.path}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <ImageIcon className="h-10 w-10 text-text" />
                <p className="mt-3 text-sm font-medium text-gray-900">No image selected</p>
                <p className="font-medium text-xs text-text">Click an image to view details</p>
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
