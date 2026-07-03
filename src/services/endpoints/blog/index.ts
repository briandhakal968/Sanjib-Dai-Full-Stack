/**
 * Blog and content API service
 * @module Services/Endpoints/Blog
 */

import { apiClient } from '@/services/api/api-client';
import type { ApiResponse } from '@/types/common';
import type {
  BlogPost,
  BlogCategory,
  BlogSearchParams,
  BlogListResponse,
} from '@/types/blog';
import { Blog } from '@/constants/api-endpoints';

/**
 * Service class for blog post retrieval, search, and category listing.
 * Provides typed methods for all blog-related API interactions.
 */
export class BlogService {
  /**
   * Retrieves a paginated list of published blog posts with optional filters.
   * @param params - Search and filter parameters (category, tag, page, etc.)
   * @returns Promise resolving to a paginated blog list with categories
   */
  async getPosts(params?: BlogSearchParams): Promise<ApiResponse<BlogListResponse>> {
    return apiClient.get<BlogListResponse>(Blog.LIST, { params });
  }

  /**
   * Fetches a single blog post by its URL slug.
   * @param slug - The post's unique URL slug
   * @returns Promise resolving to the full blog post detail
   */
  async getPostBySlug(slug: string): Promise<ApiResponse<BlogPost>> {
    return apiClient.get<BlogPost>(Blog.DETAIL(slug));
  }

  /**
   * Retrieves all available blog categories.
   * @returns Promise resolving to an array of blog categories
   */
  async getCategories(): Promise<ApiResponse<BlogCategory[]>> {
    return apiClient.get<BlogCategory[]>(Blog.CATEGORIES);
  }

  /**
   * Fetches blog posts related to a given post slug.
   * @param slug - The current post's slug used to find related content
   * @returns Promise resolving to an array of related blog posts
   */
  async getRelatedPosts(slug: string): Promise<ApiResponse<BlogPost[]>> {
    return apiClient.get<BlogPost[]>(`${Blog.DETAIL(slug)}/related`);
  }

  /**
   * Performs a free-text search across all published blog posts.
   * @param query - The search query string
   * @returns Promise resolving to matching blog posts
   */
  async searchPosts(query: string): Promise<ApiResponse<BlogPost[]>> {
    return apiClient.get<BlogPost[]>(Blog.LIST, { params: { query } });
  }
}

/** Singleton blog service instance */
export const blogService = new BlogService();
