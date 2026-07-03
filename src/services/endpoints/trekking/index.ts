/**
 * Tour and seat-sharing API service
 * @module Services/Endpoints/Tour
 */

import { apiClient } from '@/services/api/api-client';
import type { ApiResponse } from '@/types/common';
import type { Trek, TrekSearchParams, TrekListResponse } from '@/types/trek';
import type { BookingConfirmation } from '@/types/booking';
import { Treks } from '@/constants/api-endpoints';

/** Data required to book a Trekking */
export interface HelicopterBookingData {
  /** The tour slug or ID to book */
  tourId: string;
  /** Preferred booking date (ISO 8601) */
  date: string;
  /** Number of passengers */
  passengers: number;
  /** Customer contact email */
  email: string;
  /** Customer contact phone */
  phone: string;
  /** Any special requests */
  specialRequests?: string;
}

/** Parameters for seat-sharing search queries */
export interface SeatSearchParams {
  /** Destination or route */
  destination?: string;
  /** Travel date (ISO 8601) */
  date?: string;
  /** Number of seats needed */
  seats?: number;
}

/** Result of a seat-sharing availability search */
export interface SeatSearchResult {
  /** Available seat-sharing options */
  seats: Array<{
    /** Unique seat offering identifier */
    id: string;
    /** Tour name */
    tourName: string;
    /** Departure date */
    date: string;
    /** Available seats count */
    availableSeats: number;
    /** Price per seat */
    pricePerSeat: { amount: number; currency: string };
    /** Departure time */
    departureTime: string;
  }>;
}

/** Data required to book a seat-sharing slot */
export interface SeatBookingData {
  /** Seat offering ID */
  seatId: string;
  /** Number of seats to book */
  seats: number;
  /** Customer email */
  email: string;
  /** Customer phone */
  phone: string;
  /** Passenger names */
  passengers: Array<{ firstName: string; lastName: string }>;
}

/**
 * Service class for Trekking and seat-sharing operations.
 * Provides typed methods for all helicopter-related API interactions.
 */
export class TrekService {
  /**
   * Retrieves a paginated list of Trekkings with optional search filters.
   * @param params - Search and filter parameters
   * @returns Promise resolving to a paginated tour list response
   */
  async getAll(params?: TrekSearchParams): Promise<ApiResponse<TrekListResponse>> {
    return apiClient.get<TrekListResponse>(Treks.LIST, { params });
  }

  /**
   * Fetches a single Trekking by its URL slug.
   * @param slug - The tour's unique URL slug
   * @returns Promise resolving to the Trekking detail
   */
  async getBySlug(slug: string): Promise<ApiResponse<Trek>> {
    return apiClient.get<Trek>(Treks.DETAIL(slug));
  }

  /**
   * Retrieves a curated list of popular or featured Trekkings.
   * @returns Promise resolving to an array of popular tours
   */
  async getPopular(): Promise<ApiResponse<TrekListResponse>> {
    return apiClient.get<TrekListResponse>(Treks.LIST, { params: { isPopular: true } });
  }

  /**
   * Submits a Trekking booking request.
   * @param data - The booking payload including tour, date, and customer info
   * @returns Promise resolving to the booking confirmation
   */
  async bookTour(data: HelicopterBookingData): Promise<ApiResponse<BookingConfirmation>> {
    return apiClient.post<BookingConfirmation>(Treks.BOOK, data);
  }

  /**
   * Searches for available seat-sharing slots.
   * @param params - Search parameters (destination, date, seats)
   * @returns Promise resolving to available seat options
   */
  async searchSeats(params: SeatSearchParams): Promise<ApiResponse<SeatSearchResult>> {
    return apiClient.get<SeatSearchResult>('/api/helis/seats', { params });
  }

  /**
   * Books seats in a shared Trekking.
   * @param data - The seat booking payload including seat selection and passenger info
   * @returns Promise resolving to the booking confirmation
   */
  async bookSeat(data: SeatBookingData): Promise<ApiResponse<BookingConfirmation>> {
    return apiClient.post<BookingConfirmation>('/api/helis/seats/book', data);
  }
}

/** Singleton helicopter service instance */
export const trekService = new TrekService();
