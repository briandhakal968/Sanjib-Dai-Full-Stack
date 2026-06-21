/**
 * --------------------------------------------------------------------------
 * File Name: media.ts
 * Description: API service for the admin media library.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

import { apiClient } from '@/services/api/api-client';
import type { MediaFolder, MediaListResponse, MediaUploadResponse } from '@/types/media';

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
  list: async (params: ListParams = {}): Promise<MediaListResponse> => {
    const searchParams = new URLSearchParams();

    if (params.folder) {
      searchParams.set('folder', params.folder);
    }

    if (params.search) {
      searchParams.set('search', params.search);
    }

    searchParams.set('page', String(params.page ?? 1));
    searchParams.set('limit', String(params.limit ?? 24));

    const response = await apiClient.get<MediaListResponse>(`${BASE}?${searchParams.toString()}`);
    return response.data;
  },

  /**
   * Upload a new media file.
   */
  upload: async (file: File, folder: MediaFolder): Promise<MediaUploadResponse> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);

    const response = await apiClient.upload<MediaUploadResponse>(BASE, formData);
    return response.data;
  },

  /**
   * Delete a media item.
   */
  delete: async (id: string): Promise<void> => {
    await apiClient.delete<null>(`${BASE}/${id}`);
  },
};
