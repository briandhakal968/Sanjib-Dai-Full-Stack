/**
 * --------------------------------------------------------------------------
 * File Name: media.ts
 * Description: Type definitions for the admin media library.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

export type MediaFolder = 'images' | 'videos' | 'audios';

export interface MediaItem {
  id: string;
  externalId: string;
  filename: string;
  originalName: string | null;
  path: string;
  mimeType: string | null;
  folder: MediaFolder;
  size: number;
  fileHash: string | null;
  createdAt: string;
}

export interface MediaListResponse {
  data: MediaItem[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  counts: {
    images: number;
    videos: number;
    audios: number;
  };
}

export interface MediaUploadResponse {
  success: boolean;
  message: string;
  data: MediaItem;
}

export interface MediaBulkUploadResponse {
  uploaded: MediaItem[];
  errors: Array<{ filename: string; error: string }>;
}
