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
    files.forEach((file) => formData.append('files[]', file));
    formData.append('folder', folder);

    return apiClient.upload<MediaBulkUploadResponse>(`${BASE}/bulk`, formData);
  },

  /**
   * Delete a media item.
   */
  delete: async (id: string): Promise<ApiResponse<null>> => {
    return apiClient.delete<null>(`${BASE}/${id}`);
  },
};
