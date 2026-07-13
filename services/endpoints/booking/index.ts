/**
 * Booking management API service
 * @module Services/Endpoints/Booking
 */

import { apiClient } from '@/services/api/api-client';
import type { ApiResponse } from '@/types/common';
import type { Booking, BookingConfirmation, BookingDetails } from '@/types/booking';
import type { Trek } from '@/types/trek';
import { Booking as BookingEndpoints } from '@/constants/api-endpoints';

/** Generic pagination query parameters */
export interface PaginationParams {
  /** Page number (1-indexed) */
  page?: number;
  /** Items per page */
  limit?: number;
  /** Sort field */
  sortBy?: string;
  /** Sort direction */
  sortOrder?: 'asc' | 'desc';
}

/** Data for submitting a custom travel booking request */
export interface CustomBookingData {
  /** Service details */
  details: BookingDetails;
  /** Customer email */
  email: string;
  /** Customer phone */
  phone: string;
  /** Customer full name */
  name: string;
  /** Preferred contact method */
  contactMethod?: 'email' | 'phone';
  /** Additional notes */
  notes?: string;
}

/**
 * Service class for managing user bookings, saved packages, and custom booking requests.
 * Provides typed methods for all booking-related API interactions.
 */
export class BookingService {
  /**
   * Retrieves the authenticated user's bookings with optional pagination.
   * @param params - Pagination and sorting parameters
   * @returns Promise resolving to a paginated booking list
   */
  async getBookings(params?: PaginationParams): Promise<ApiResponse<Booking[]>> {
    return apiClient.get<Booking[]>(BookingEndpoints.LIST, { params });
  }

  /**
   * Fetches a single booking by its unique identifier.
   * @param id - The booking UUID
   * @returns Promise resolving to the full booking record
   */
  async getBookingById(id: string): Promise<ApiResponse<Booking>> {
    return apiClient.get<Booking>(BookingEndpoints.DETAIL(id));
  }

  /**
   * Requests cancellation of an existing booking.
   * @param id - The booking UUID to cancel
   * @param reason - Optional cancellation reason
   * @returns Promise resolving to the updated booking record
   */
  async cancelBooking(id: string, reason?: string): Promise<ApiResponse<Booking>> {
    return apiClient.patch<Booking>(BookingEndpoints.CANCEL(id), { reason });
  }

  /**
   * Fetches the authenticated user's upcoming trips.
   * @returns Promise resolving to an array of upcoming bookings
   */
  async getUpcomingTrips(): Promise<ApiResponse<Booking[]>> {
    return apiClient.get<Booking[]>(`${BookingEndpoints.LIST}?status=upcoming`);
  }

  /**
   * Fetches the authenticated user's completed trips.
   * @returns Promise resolving to an array of completed bookings
   */
  async getCompletedTrips(): Promise<ApiResponse<Booking[]>> {
    return apiClient.get<Booking[]>(`${BookingEndpoints.LIST}?status=completed`);
  }

  /**
   * Submits a custom / tailored booking request.
   * @param data - The custom booking request payload
   * @returns Promise resolving to a booking confirmation
   */
  async submitCustomBooking(data: CustomBookingData): Promise<ApiResponse<BookingConfirmation>> {
    return apiClient.post<BookingConfirmation>(BookingEndpoints.CREATE, data);
  }

  /**
   * Creates a new booking from the checkout page.
   * @param data - The booking payload including customer info, details, and price
   * @returns Promise resolving to the created booking
   */
  async createBooking(data: {
    type: string;
    customerInfo: {
      firstName: string;
      lastName: string;
      email: string;
      phone: string;
      country?: string;
      city?: string;
    };
    details: {
      tourId?: string;
      tourTitle?: string;
      tourSlug?: string;
      date: string;
      passengers: number;
      specialRequests?: string;
    };
    price: {
      amount: number;
      currency: string;
      label?: string;
    };
  }): Promise<ApiResponse<Booking>> {
    return apiClient.post<Booking>(BookingEndpoints.CREATE, data);
  }

  /**
   * Retrieves the authenticated user's saved/wishlisted Trekkings.
   * @returns Promise resolving to an array of saved tours
   */
  async getSavedPackages(): Promise<ApiResponse<Trek[]>> {
    return apiClient.get<Trek[]>('/api/wishlist');
  }

  /**
   * Saves a Trekking to the user's wishlist.
   * @param tourId - The tour UUID to save
   * @returns Promise resolving to void on success
   */
  async savePackage(tourId: string): Promise<ApiResponse<void>> {
    return apiClient.post<void>('/api/wishlist', { tourId });
  }

  /**
   * Removes a Trekking from the user's wishlist.
   * @param tourId - The tour UUID to remove
   * @returns Promise resolving to void on success
   */
  async removeSavedPackage(tourId: string): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(`/api/wishlist/${tourId}`);
  }
}

/** Singleton booking service instance */
export const bookingService = new BookingService();
