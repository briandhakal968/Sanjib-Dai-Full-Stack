/**
 * Public Region service
 * @module Services/Endpoints/Region
 * @description Public API interactions for trekking regions.
 */

import { apiClient } from '@/services/api/api-client';
import { Public } from '@/constants/api-endpoints';
import type { ApiResponse } from '@/types/common';
import type { Region } from '@/types/region';

export class RegionService {
  /** Fetch all active regions (public). */
  async getRegions(): Promise<ApiResponse<Region[]>> {
    return apiClient.get<Region[]>(Public.REGIONS);
  }

  /** Fetch a single region by slug (public). */
  async getRegion(slug: string): Promise<ApiResponse<Region>> {
    return apiClient.get<Region>(Public.REGION_DETAIL(slug));
  }
}

export const regionService = new RegionService();
