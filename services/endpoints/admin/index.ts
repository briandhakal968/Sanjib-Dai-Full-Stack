/**
 * Admin panel API service
 * @module Services/Endpoints/Admin
 * @description CRUD operations for the Yakspirit Adventures admin dashboard.
 */

import { apiClient } from '@/services/api/api-client';
import { Admin } from '@/constants/api-endpoints';
import type { ApiResponse, PaginationMeta } from '@/types/common';
import type { Trek } from '@/types/trek';
import type { BlogPost } from '@/types/blog';
import type { DynamicPage } from '@/types/cms';
import type { Booking } from '@/types/booking';
import type { User } from '@/types/auth';
import type { TeamMember, TeamMemberInput } from '@/types/team';
import type { FAQ, FAQInput } from '@/types/faq';
import type { PlanYourTripInquiry, InquiryStatus } from '@/types/plan-your-trip';
import type { ContactSubmission } from '@/types/contact';
import type { Region, RegionInput } from '@/types/region';
import type { CategoryPageSetting, CategoryPageSettingInput, TourCategory } from '@/types/category-page-setting';

/** Dashboard statistics returned by the admin API. */
export interface AdminDashboardStats {
  tours: number;
  blogPosts: number;
  pages: number;
  bookings: number;
  users: number;
  pendingBookings: number;
}

/** Paginated list wrapper used by admin endpoints. */
export interface AdminListResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

/** Blog category as managed by the admin panel. */
export interface AdminBlogCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  postCount: number;
}

/** Input payload for creating or updating a tour. */
export type AdminTourInput = Omit<Trek, 'id' | 'createdAt' | 'updatedAt' | 'status'> & {
  status: 'active' | 'inactive' | 'draft';
};

/** Input payload for creating or updating a blog post. */
export interface AdminBlogPostInput {
  title: string;
  slug: string;
  content: string;
  featuredImage: { url: string; alt?: string; type?: string };
  categoryId: string;
  tags: string[];
  status: 'draft' | 'published' | 'archived';
  seo: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
  readingTime: number;
}

/** Input payload for creating or updating a CMS page. */
export interface AdminPageInput {
  title: string;
  slug: string;
  content: DynamicPage['content'];
  bannerImage?: { url: string; alt?: string; type?: string } | null;
  seo: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
  status: 'draft' | 'published';
}

/** Input payload for creating or updating a booking. */
export interface AdminBookingInput {
  type: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  customerInfo: Booking['customer'];
  details: Booking['details'];
  price: Booking['price'];
  payment?: Booking['payment'];
  userId?: string;
}

/** Input payload for creating or updating a user. */
export interface AdminUserInput {
  name: string;
  email: string;
  password?: string;
  role: 'admin';
}

/**
 * Service class for admin dashboard API interactions.
 */
export class AdminService {
  // ─── Dashboard ─────────────────────────────────────────────────────────────

  async getDashboardStats(): Promise<ApiResponse<AdminDashboardStats>> {
    return apiClient.get<AdminDashboardStats>(Admin.DASHBOARD);
  }

  // ─── Tours ─────────────────────────────────────────────────────────────────

  async getTours(params?: { page?: number; limit?: number; search?: string; category?: string; subCategory?: string }): Promise<ApiResponse<AdminListResponse<Trek>>> {
    return apiClient.get<AdminListResponse<Trek>>(Admin.TOURS, { params });
  }

  async getTour(id: string): Promise<ApiResponse<Trek>> {
    return apiClient.get<Trek>(Admin.TOUR_DETAIL(id));
  }

  async createTour(data: AdminTourInput): Promise<ApiResponse<Trek>> {
    return apiClient.post<Trek>(Admin.TOURS, data);
  }

  async updateTour(id: string, data: AdminTourInput): Promise<ApiResponse<Trek>> {
    return apiClient.put<Trek>(Admin.TOUR_DETAIL(id), data);
  }

  async deleteTour(id: string): Promise<ApiResponse<null>> {
    return apiClient.delete<null>(Admin.TOUR_DETAIL(id));
  }

  // ─── Blog Categories ───────────────────────────────────────────────────────

  async getBlogCategories(): Promise<ApiResponse<AdminBlogCategory[]>> {
    return apiClient.get<AdminBlogCategory[]>(Admin.BLOG_CATEGORIES);
  }

  async createBlogCategory(data: { name: string; slug: string; description?: string }): Promise<ApiResponse<AdminBlogCategory>> {
    return apiClient.post<AdminBlogCategory>(Admin.BLOG_CATEGORIES, data);
  }

  async deleteBlogCategory(id: string): Promise<ApiResponse<null>> {
    return apiClient.delete<null>(Admin.BLOG_CATEGORY_DETAIL(id));
  }

  // ─── Blog Posts ────────────────────────────────────────────────────────────

  async getBlogPosts(params?: { page?: number; limit?: number; search?: string; status?: string; category?: string }): Promise<ApiResponse<AdminListResponse<BlogPost>>> {
    return apiClient.get<AdminListResponse<BlogPost>>(Admin.BLOG_POSTS, { params });
  }

  async getBlogPost(id: string): Promise<ApiResponse<BlogPost>> {
    return apiClient.get<BlogPost>(Admin.BLOG_POST_DETAIL(id));
  }

  async createBlogPost(data: AdminBlogPostInput): Promise<ApiResponse<BlogPost>> {
    return apiClient.post<BlogPost>(Admin.BLOG_POSTS, data);
  }

  async updateBlogPost(id: string, data: AdminBlogPostInput): Promise<ApiResponse<BlogPost>> {
    return apiClient.put<BlogPost>(Admin.BLOG_POST_DETAIL(id), data);
  }

  async deleteBlogPost(id: string): Promise<ApiResponse<null>> {
    return apiClient.delete<null>(Admin.BLOG_POST_DETAIL(id));
  }

  async bulkDeleteBlogPosts(slugs: string[]): Promise<ApiResponse<{ deleted: number }>> {
    return apiClient.post<{ deleted: number }>(Admin.BLOG_POSTS_BULK_DELETE, { slugs });
  }

  // ─── CMS Pages ─────────────────────────────────────────────────────────────

  async getPages(params?: { page?: number; limit?: number; search?: string }): Promise<ApiResponse<AdminListResponse<DynamicPage>>> {
    return apiClient.get<AdminListResponse<DynamicPage>>(Admin.PAGES, { params });
  }

  async getPage(id: string): Promise<ApiResponse<DynamicPage>> {
    return apiClient.get<DynamicPage>(Admin.PAGE_DETAIL(id));
  }

  async createPage(data: AdminPageInput): Promise<ApiResponse<DynamicPage>> {
    return apiClient.post<DynamicPage>(Admin.PAGES, data);
  }

  async updatePage(id: string, data: AdminPageInput): Promise<ApiResponse<DynamicPage>> {
    return apiClient.put<DynamicPage>(Admin.PAGE_DETAIL(id), data);
  }

  async deletePage(id: string): Promise<ApiResponse<null>> {
    return apiClient.delete<null>(Admin.PAGE_DETAIL(id));
  }

  // ─── Bookings ──────────────────────────────────────────────────────────────

  async getBookings(params?: { page?: number; limit?: number; search?: string; status?: string; type?: string }): Promise<ApiResponse<AdminListResponse<Booking>>> {
    return apiClient.get<AdminListResponse<Booking>>(Admin.BOOKINGS, { params });
  }

  async getBooking(id: string): Promise<ApiResponse<Booking>> {
    return apiClient.get<Booking>(Admin.BOOKING_DETAIL(id));
  }

  async createBooking(data: AdminBookingInput): Promise<ApiResponse<Booking>> {
    return apiClient.post<Booking>(Admin.BOOKINGS, data);
  }

  async updateBookingStatus(id: string, status: Booking['status'], payment?: Booking['payment'], cancellationReason?: string): Promise<ApiResponse<Booking>> {
    return apiClient.patch<Booking>(Admin.BOOKING_DETAIL(id), { status, payment, cancellationReason });
  }

  async deleteBooking(id: string): Promise<ApiResponse<null>> {
    return apiClient.delete<null>(Admin.BOOKING_DETAIL(id));
  }

  // ─── Users ─────────────────────────────────────────────────────────────────

  async getUsers(params?: { page?: number; limit?: number; search?: string; role?: string }): Promise<ApiResponse<AdminListResponse<User>>> {
    return apiClient.get<AdminListResponse<User>>(Admin.USERS, { params });
  }

  async getUser(id: string): Promise<ApiResponse<User>> {
    return apiClient.get<User>(Admin.USER_DETAIL(id));
  }

  async createUser(data: AdminUserInput): Promise<ApiResponse<User>> {
    return apiClient.post<User>(Admin.USERS, data);
  }

  async updateUser(id: string, data: AdminUserInput): Promise<ApiResponse<User>> {
    return apiClient.put<User>(Admin.USER_DETAIL(id), data);
  }

  async deleteUser(id: string): Promise<ApiResponse<null>> {
    return apiClient.delete<null>(Admin.USER_DETAIL(id));
  }

  // ─── Team Members ──────────────────────────────────────────────────────────

  async getTeamMembers(params?: { page?: number; limit?: number; search?: string }): Promise<ApiResponse<AdminListResponse<TeamMember>>> {
    return apiClient.get<AdminListResponse<TeamMember>>(Admin.TEAM, { params });
  }

  async getTeamMember(id: string): Promise<ApiResponse<TeamMember>> {
    return apiClient.get<TeamMember>(Admin.TEAM_DETAIL(id));
  }

  async createTeamMember(data: TeamMemberInput): Promise<ApiResponse<TeamMember>> {
    return apiClient.post<TeamMember>(Admin.TEAM, data);
  }

  async updateTeamMember(id: string, data: TeamMemberInput): Promise<ApiResponse<TeamMember>> {
    return apiClient.put<TeamMember>(Admin.TEAM_DETAIL(id), data);
  }

  async deleteTeamMember(id: string): Promise<ApiResponse<null>> {
    return apiClient.delete<null>(Admin.TEAM_DETAIL(id));
  }

  // ─── FAQ ───────────────────────────────────────────────────────────────────

  async getFAQs(params?: { page?: number; limit?: number; search?: string; category?: string }): Promise<ApiResponse<AdminListResponse<FAQ>>> {
    return apiClient.get<AdminListResponse<FAQ>>(Admin.FAQ, { params });
  }

  async getFAQ(id: string): Promise<ApiResponse<FAQ>> {
    return apiClient.get<FAQ>(Admin.FAQ_DETAIL(id));
  }

  async createFAQ(data: FAQInput): Promise<ApiResponse<FAQ>> {
    return apiClient.post<FAQ>(Admin.FAQ, data);
  }

  async updateFAQ(id: string, data: FAQInput): Promise<ApiResponse<FAQ>> {
    return apiClient.put<FAQ>(Admin.FAQ_DETAIL(id), data);
  }

  async deleteFAQ(id: string): Promise<ApiResponse<null>> {
    return apiClient.delete<null>(Admin.FAQ_DETAIL(id));
  }

  // ─── Plan Your Trip Inquiries ──────────────────────────────────────────────

  async getPlanYourTripInquiries(params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: InquiryStatus;
  }): Promise<ApiResponse<AdminListResponse<PlanYourTripInquiry>>> {
    return apiClient.get<AdminListResponse<PlanYourTripInquiry>>(Admin.PLAN_YOUR_TRIP, { params });
  }

  async getPlanYourTripInquiry(id: string): Promise<ApiResponse<PlanYourTripInquiry>> {
    return apiClient.get<PlanYourTripInquiry>(Admin.PLAN_YOUR_TRIP_DETAIL(id));
  }

  async updatePlanYourTripStatus(id: string, status: InquiryStatus): Promise<ApiResponse<PlanYourTripInquiry>> {
    return apiClient.patch<PlanYourTripInquiry>(Admin.PLAN_YOUR_TRIP_DETAIL(id), { status });
  }

  async deletePlanYourTripInquiry(id: string): Promise<ApiResponse<null>> {
    return apiClient.delete<null>(Admin.PLAN_YOUR_TRIP_DETAIL(id));
  }

  // ─── Contact Submissions ───────────────────────────────────────────────────

  async getContactSubmissions(params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: 'read' | 'unread';
  }): Promise<ApiResponse<AdminListResponse<ContactSubmission>>> {
    return apiClient.get<AdminListResponse<ContactSubmission>>(Admin.CONTACT_SUBMISSIONS, { params });
  }

  async getContactSubmission(id: string): Promise<ApiResponse<ContactSubmission>> {
    return apiClient.get<ContactSubmission>(Admin.CONTACT_SUBMISSION_DETAIL(id));
  }

  async deleteContactSubmission(id: string): Promise<ApiResponse<null>> {
    return apiClient.delete<null>(Admin.CONTACT_SUBMISSION_DETAIL(id));
  }

  // ─── Regions ───────────────────────────────────────────────────────────────

  async getRegions(params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: 'active' | 'inactive';
  }): Promise<ApiResponse<AdminListResponse<Region>>> {
    return apiClient.get<AdminListResponse<Region>>(Admin.REGIONS, { params });
  }

  async getRegion(id: string | number): Promise<ApiResponse<Region>> {
    return apiClient.get<Region>(Admin.REGION_DETAIL(id));
  }

  async createRegion(data: RegionInput): Promise<ApiResponse<Region>> {
    return apiClient.post<Region>(Admin.REGIONS, data);
  }

  async updateRegion(id: string | number, data: RegionInput): Promise<ApiResponse<Region>> {
    return apiClient.put<Region>(Admin.REGION_DETAIL(id), data);
  }

  async deleteRegion(id: string | number): Promise<ApiResponse<null>> {
    return apiClient.delete<null>(Admin.REGION_DETAIL(id));
  }

  // ─── Category Page Hero Settings ───────────────────────────────────────────

  async getCategoryPageSettings(): Promise<ApiResponse<CategoryPageSetting[]>> {
    return apiClient.get<CategoryPageSetting[]>(Admin.CATEGORY_PAGE_SETTINGS);
  }

  async updateCategoryPageSetting(
    category: TourCategory,
    data: CategoryPageSettingInput,
  ): Promise<ApiResponse<CategoryPageSetting>> {
    return apiClient.put<CategoryPageSetting>(
      Admin.CATEGORY_PAGE_SETTING_DETAIL(category),
      data,
    );
  }
}

/** Singleton admin service instance. */
export const adminService = new AdminService();
