/**
 * Authentication and user profile API service
 * @module Services/Endpoints/Auth
 */

import { apiClient } from '@/services/api/api-client';
import type { ApiResponse } from '@/types/common';
import type {
  User,
  LoginRequest,
  AuthResponse,
} from '@/types/auth';
import { Auth } from '@/constants/api-endpoints';

/**
 * Service class for authentication, authorization, and user profile management.
 * Provides typed methods for login, registration, password management, OTP verification,
 * social authentication, and profile CRUD operations.
 */
export class AuthService {
  /**
   * Authenticates a user with email and password credentials.
   * @param data - The login credentials
   * @returns Promise resolving to an auth response containing tokens and user data
   */
  async login(data: LoginRequest): Promise<ApiResponse<AuthResponse>> {
    return apiClient.post<AuthResponse>(Auth.LOGIN, data);
  }

  /**
   * Creates a new user account.
   * @param data - The registration form data
   * @returns Promise resolving to an auth response with the new user's tokens
   */
  /**
   * Logs out the current user and invalidates their session on the server.
   * @returns Promise resolving to void on successful logout
   */
  async logout(): Promise<ApiResponse<void>> {
    return apiClient.post<void>(Auth.LOGOUT);
  }

  /**
   * Fetches the currently authenticated user's profile.
   * @returns Promise resolving to the user profile
   */
  async getProfile(): Promise<ApiResponse<User>> {
    return apiClient.get<User>(Auth.PROFILE);
  }

  /**
   * Updates the authenticated user's profile data.
   * @param data - Partial user data containing only the fields to update
   * @returns Promise resolving to the updated user profile
   */
  async updateProfile(data: Partial<User>): Promise<ApiResponse<User>> {
    return apiClient.patch<User>(Auth.UPDATE_PROFILE, data);
  }
}

/** Singleton auth service instance */
export const authService = new AuthService();
