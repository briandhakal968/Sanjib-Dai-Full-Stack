/**
 * Public FAQ service
 * @module Services/Endpoints/FAQ
 * @description Public FAQ API interactions for the frontend.
 */

import { apiClient } from '@/services/api/api-client';
import { Admin } from '@/constants/api-endpoints';
import type { ApiResponse } from '@/types/common';
import type { FAQ, FAQCategory } from '@/types/faq';

export interface FAQListResponse {
  faqs: FAQ[];
  categories: FAQCategory[];
}

export class FAQService {
  async getFAQs(): Promise<ApiResponse<FAQListResponse>> {
    return apiClient.get<FAQListResponse>(Admin.PUBLIC_FAQS);
  }
}

export const faqService = new FAQService();
