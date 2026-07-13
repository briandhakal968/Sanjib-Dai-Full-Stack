/**
 * Public Category Page Settings service
 * @module Services/Endpoints/CategoryPageSetting
 */

import { apiClient } from '@/services/api/api-client';
import { Public } from '@/constants/api-endpoints';
import type { ApiResponse } from '@/types/common';
import type { CategoryPageSetting } from '@/types/category-page-setting';

export class CategoryPageSettingService {
  async getSettings(): Promise<ApiResponse<CategoryPageSetting[]>> {
    return apiClient.get<CategoryPageSetting[]>(Public.CATEGORY_PAGE_SETTINGS);
  }
}

export const categoryPageSettingService = new CategoryPageSettingService();
