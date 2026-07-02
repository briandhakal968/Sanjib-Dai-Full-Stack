/**
 * --------------------------------------------------------------------------
 * File Name: media.ts
 * Description: API service for the admin media library.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

import { apiClient } from '@/services/api/api-client';
import type { ApiResponse } from '@/types/common';
import type { MediaFolder, MediaListResponse, MediaUploadResponse, MediaBulkUploadResponse } from '@/types/media';

interface ListParams {
  folder?: MediaFolder;
  search?: string;
  page?: number;
  limit?: number;
}

const BASE = '/api/admin/media';

export const mediaService = {
  /**
   * Fetch a paginated list of media items.
   */
  list: async (params: ListParams = {}): Promise<ApiResponse<MediaListResponse>> => {
    const searchParams = new URLSearchParams();

    if (params.folder) {
      searchParams.set('folder', params.folder);
    }

    if (params.search) {
      searchParams.set('search', params.search);
    }

    searchParams.set('page', String(params.page ?? 1));
    searchParams.set('limit', String(params.limit ?? 24));

    return apiClient.get<MediaListResponse>(`${BASE}?${searchParams.toString()}`);
  },

  /**
   * Upload a new media file.
   */
  upload: async (file: File, folder: MediaFolder): Promise<ApiResponse<MediaUploadResponse>> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);

    return apiClient.upload<MediaUploadResponse>(BASE, formData);
  },

  /**
   * Bulk upload multiple files (max 20).
   */
  bulkUpload: async (files: File[], folder: MediaFolder): Promise<ApiResponse<MediaBulkUploadResponse>> => {
    const formData = new FormData();
    // Collect the field names so we can show them to the user in the
    // error banner if the upload fails — makes debugging field-name
    // mismatches with the backend trivial.
    const fieldNames: string[] = [];
    files.forEach((file) => {
      formData.append('files[]', file);
      fieldNames.push('files[]');
    });
    formData.append('folder', folder);
    fieldNames.push('folder');

    if (process.env.NODE_ENV === 'development') {
      console.group('[MediaService] bulkUpload');
      fieldNames.forEach((name, i) => {
        const value = formData.get(name);
        if (value instanceof File) {
          console.log(`  [${i + 1}] key="${name}" → File(name="${value.name}", size=${value.size}, type="${value.type}")`);
        } else {
          console.log(`  [${i + 1}] key="${name}" → "${value}"`);
        }
      });
      console.log(`Total entries: ${fieldNames.length}`);
      console.groupEnd();
    }

    try {
      return await apiClient.upload<MediaBulkUploadResponse>(`${BASE}/bulk`, formData, undefined, {
        skipCSRF: true,
      });
    } catch (err) {
      // Attach the field names we sent so the UI can show them in the
      // error banner — this makes it obvious whether the FormData is
      // structured the way the backend expects.
      (err as { _sentFields?: string[] })._sentFields = fieldNames;
      throw err;
    }
  },

  /**
   * Delete a media item.
   */
  delete: async (id: string): Promise<ApiResponse<null>> => {
    return apiClient.delete<null>(`${BASE}/${id}`);
  },
};
