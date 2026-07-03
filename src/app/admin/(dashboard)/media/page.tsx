/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin media library page.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { JSX } from 'react';
import Image from 'next/image';
import { mediaService } from '@/services/endpoints/media';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ErrorState } from '@/components/ui/error-state';
import { resolveMediaUrl } from '@/lib/utils';
import type { MediaFolder, MediaItem } from '@/types/media';
import {
  ImageIcon,
  Video,
  Music,
  Search,
  Trash2,
  Upload,
  X,
  FileIcon,
  Copy,
  Check,
  Square,
  SquareCheck,
  XCircle,
} from 'lucide-react';
import { cn } from '@/lib/cn';

const FOLDERS: { value: MediaFolder; label: string; icon: typeof ImageIcon }[] = [
  { value: 'images', label: 'Images', icon: ImageIcon },
  { value: 'videos', label: 'Videos', icon: Video },
  { value: 'audios', label: 'Audios', icon: Music },
];

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
}

interface MediaCounts {
  images: number;
  videos: number;
  audios: number;
}

export default function MediaLibraryPage(): JSX.Element {
  const [folder, setFolder] = useState<MediaFolder>('images');
  const [items, setItems] = useState<MediaItem[]>([]);
  const [counts, setCounts] = useState<MediaCounts>({ images: 0, videos: 0, audios: 0 });
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{ current: number; total: number } | null>(null);
  const [selected, setSelected] = useState<MediaItem | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [bulkMode, setBulkMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await mediaService.list({
        folder,
        search,
        page,
        limit: 40,
      });
      const payload = response.data;
      setItems(payload?.data ?? []);
      setTotalPages(payload?.meta?.totalPages ?? 1);
      if (payload?.counts) {
        setCounts(payload.counts);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load media.');
    } finally {
      setLoading(false);
    }
  }, [folder, search, page]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleFolderChange = (value: MediaFolder) => {
    setFolder(value);
    setPage(1);
    setSelectedIds(new Set());
  };

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPage(1);
    void load();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const maxFiles = 20;
    const toUpload = Array.from(files).slice(0, maxFiles);
    if (files.length > maxFiles) {
      setError(`Maximum ${maxFiles} files allowed. Only the first ${maxFiles} will be uploaded.`);
    }

    setUploading(true);
    setUploadProgress({ current: 0, total: toUpload.length });

    try {
      const result = await mediaService.bulkUpload(toUpload, folder);
      if (result.data?.errors?.length) {
        setError(`${result.data.errors.length} file(s) failed to upload.`);
      }
      setPage(1);
      await load();
    } catch (err: unknown) {
      if (process.env.NODE_ENV === 'development') {
        // Dump everything we can about the error so the empty `{}` in the
        // console becomes a useful diagnostic.
        const e = err as Record<string, unknown> & { message?: string; name?: string };
        const ownKeys = err ? Object.getOwnPropertyNames(err) : [];
        console.error('[MediaLibrary] upload failed', {
          constructor: (err as { constructor?: { name?: string } })?.constructor?.name,
          name: e?.name,
          message: e?.message,
          code: (err as { code?: string })?.code,
          status: (err as { response?: { status?: number } })?.response?.status,
          responseData: (err as { response?: { data?: unknown } })?.response?.data,
          sentFields: (err as { _sentFields?: string[] })._sentFields,
          ownKeys,
          stringified: (() => {
            try { return JSON.stringify(err); } catch { return '<unserializable>'; }
          })(),
        });
      }
      const apiErr = err as { message?: string; _sentFields?: string[] };
      const sentFields = apiErr?._sentFields;
      const fieldInfo = sentFields?.length
        ? ` (sent fields: ${sentFields.join(', ')})`
        : '';
      setError(`${apiErr?.message ?? 'Failed to upload files.'}${fieldInfo}`);
    } finally {
      setUploading(false);
      setUploadProgress(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDelete = async () => {
    if (!selected) return;
    setDeleting(true);
    try {
      await mediaService.delete(selected.id);
      setSelected(null);
      await load();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to delete media.');
    } finally {
      setDeleting(false);
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.size === 0) return;
    if (!confirm(`Delete ${selectedIds.size} selected items?`)) return;

    setDeleting(true);
    try {
      const promises = Array.from(selectedIds).map((id) => mediaService.delete(id));
      await Promise.all(promises);
      setSelectedIds(new Set());
      setBulkMode(false);
      await load();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to delete some items.');
    } finally {
      setDeleting(false);
    }
  };

  const toggleSelection = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const selectAll = () => {
    setSelectedIds(new Set(items.map((item) => item.id)));
  };

  const clearSelection = () => {
    setSelectedIds(new Set());
  };

  const handleCopyLink = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = url;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getFolderCount = (f: MediaFolder): number => {
    return counts[f] ?? 0;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy">Media Library</h1>
          <p className="font-medium text-sm text-gray-900">Manage images, videos, and audio files for the website.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={bulkMode ? 'primary' : 'outline'}
            onClick={() => {
              setBulkMode(!bulkMode);
              setSelectedIds(new Set());
            }}
          >
            {bulkMode ? (
              <>
                <XCircle className="mr-1 h-4 w-4" />
                Cancel
              </>
            ) : (
              <>
                <SquareCheck className="mr-1 h-4 w-4" />
                Bulk Select
              </>
            )}
          </Button>
          <Button onClick={() => fileInputRef.current?.click()} disabled={uploading}>
            <Upload className="mr-1 h-4 w-4" />
            {uploading && uploadProgress
              ? `Uploading ${uploadProgress.current}/${uploadProgress.total}`
              : 'Upload'}
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={
              folder === 'images'
                ? 'image/*'
                : folder === 'videos'
                  ? 'video/*'
                  : 'audio/*'
            }
            className="hidden"
            onChange={handleFileChange}
          />
        </div>
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="inline-flex rounded-lg border border-gray-200 bg-white p-1">
          {FOLDERS.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              onClick={() => handleFolderChange(value)}
              className={cn(
                'flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors',
                folder === value
                  ? 'bg-white text-text'
                  : 'text-gray-900 hover:bg-gray-50 hover:text-gray-900',
              )}
              aria-pressed={folder === value}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
              <span
                className={cn(
                  'ml-1 rounded-full px-2 py-0.5 text-xs font-bold',
                  folder === value
                    ? 'bg-white text-text'
                    : 'bg-gray-100 text-gray-900',
                )}
              >
                {getFolderCount(value)}
              </span>
            </button>
          ))}
        </div>

        <form onSubmit={handleSearch} className="w-full max-w-sm">
          <Input
            placeholder="Search media..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            leftIcon={<Search className="h-4 w-4" />}
          />
        </form>
      </div>

      {/* Bulk action bar */}
      {bulkMode && selectedIds.size > 0 && (
        <div className="flex items-center justify-between rounded-xl border border-yellow bg-yellow px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-navy">
              {selectedIds.size} selected
            </span>
            <button
              type="button"
              onClick={selectAll}
              className="text-xs font-semibold text-text hover:text-text"
            >
              Select All
            </button>
            <button
              type="button"
              onClick={clearSelection}
              className="text-xs font-semibold text-text hover:text-text"
            >
              Clear
            </button>
          </div>
          <Button
            variant="danger"
            onClick={handleBulkDelete}
            disabled={deleting}
            className="bg-red-600 text-white hover:bg-red-700"
          >
            <Trash2 className="mr-1 h-4 w-4" />
            {deleting ? 'Deleting...' : 'Delete Selected'}
          </Button>
        </div>
      )}

      {error && (
        <ErrorState
          message={error}
          retry={{ label: 'Try again', onClick: load }}
        />
      )}

      {uploading ? (
        <div className="flex h-96 items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-text" />
            <span className="text-sm font-medium text-gray-900">
              {uploadProgress
                ? `Uploading ${uploadProgress.current} of ${uploadProgress.total}...`
                : 'Uploading...'}
            </span>
          </div>
        </div>
      ) : loading ? (
        <div className="flex h-96 items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-text" />
            <span className="text-sm font-medium text-gray-900">Loading...</span>
          </div>
        </div>
      ) : (
        <>
          {items.length === 0 ? (
            <div className="flex h-96 flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white">
              <ImageIcon className="h-12 w-12 text-text" />
              <p className="mt-3 text-sm font-medium text-gray-900">No media found</p>
              <p className="font-medium text-xs text-text">Upload a file to get started.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {items.map((item) => {
                const isSelected = selectedIds.has(item.id);
                return (
                  <div
                    key={item.id}
                    className={cn(
                      'group relative flex flex-col overflow-hidden rounded-lg border bg-white text-left transition-shadow',
                      isSelected
                        ? 'border-yellow shadow-md ring-2 ring-yellow'
                        : 'border-gray-200 hover:shadow-md',
                    )}
                  >
                    {/* Checkbox overlay */}
                    {bulkMode && (
                      <button
                        type="button"
                        onClick={() => toggleSelection(item.id)}
                        className="absolute left-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-md border-2 bg-white shadow-sm transition-colors"
                        style={{
                          borderColor: isSelected ? '#d9991a' : '#d1d5db',
                        }}
                      >
                        {isSelected ? (
                          <SquareCheck className="h-4 w-4 text-[#d9991a]" />
                        ) : (
                          <Square className="h-4 w-4 text-text" />
                        )}
                      </button>
                    )}

                    {/* Click handler */}
                    <button
                      type="button"
                      onClick={() => {
                        if (bulkMode) {
                          toggleSelection(item.id);
                        } else {
                          setSelected(item);
                        }
                      }}
                      className="flex flex-col text-left"
                    >
                      <div className="relative aspect-square bg-gray-100">
                        {item.mimeType?.startsWith('image/') ? (
                          <Image
                            src={resolveMediaUrl(item.path)}
                            alt={item.originalName ?? item.filename}
                            fill
                            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 16vw"
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            {item.mimeType?.startsWith('video/') ? (
                              <Video className="h-10 w-10 text-text" />
                            ) : item.mimeType?.startsWith('audio/') ? (
                              <Music className="h-10 w-10 text-text" />
                            ) : (
                              <FileIcon className="h-10 w-10 text-text" />
                            )}
                          </div>
                        )}
                      </div>
                      <div className="p-2">
                        <p className="truncate text-xs font-semibold text-gray-900" title={item.originalName ?? item.filename}>
                          {item.originalName ?? item.filename}
                        </p>
                        <p className="font-medium text-xs text-gray-900">{formatBytes(item.size)}</p>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
              >
                Previous
              </Button>
              <span className="text-sm font-semibold text-gray-900">
                Page {page} of {totalPages}
              </span>
              <Button
                variant="outline"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}

      {/* Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header with highlighted close */}
            <div className="mb-4 flex items-center justify-between">
              <h2 className="truncate pr-4 text-lg font-bold text-navy">
                {selected?.originalName ?? selected?.filename}
              </h2>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50 text-red-500 transition-colors hover:bg-red-100 hover:text-red-700"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Preview */}
            <div className="space-y-4">
              {selected?.mimeType?.startsWith('image/') && (
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-gray-100">
                  <Image
                    src={resolveMediaUrl(selected.path)}
                    alt={selected.originalName ?? selected.filename}
                    fill
                    sizes="(max-width: 768px) 100vw, 700px"
                    className="object-contain"
                  />
                </div>
              )}

              {selected?.mimeType?.startsWith('video/') && (
                <video controls className="w-full rounded-xl">
                  <source src={selected.path} type={selected.mimeType ?? 'video/mp4'} />
                  Your browser does not support the video tag.
                </video>
              )}

              {selected?.mimeType?.startsWith('audio/') && (
                <audio controls className="w-full">
                  <source src={selected.path} type={selected.mimeType ?? 'audio/mpeg'} />
                  Your browser does not support the audio tag.
                </audio>
              )}

              {/* File details */}
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                <div className="grid gap-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">URL</span>
                    <div className="flex items-center gap-2">
                      <a
                        href={selected?.path}
                        target="_blank" rel="noopener noreferrer"
                        className="max-w-xs truncate text-blue-600 hover:underline"
                        title={selected?.path}
                      >
                        {selected?.path}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyLink(selected?.path ?? '')}
                        className="flex items-center gap-1 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Link
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">Type</span>
                    <span className="text-gray-900">{selected?.mimeType ?? 'Unknown'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">Size</span>
                    <span className="text-gray-900">{selected ? formatBytes(selected.size) : '-'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">Folder</span>
                    <span className="capitalize text-gray-900">{selected?.folder}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">Filename</span>
                    <span className="text-gray-900">{selected?.filename}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end">
                <Button
                  variant="danger"
                  onClick={handleDelete}
                  disabled={deleting}
                  className="bg-red-600 text-white hover:bg-red-700"
                >
                  <Trash2 className="mr-1 h-4 w-4" />
                  {deleting ? 'Deleting...' : 'Delete'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
