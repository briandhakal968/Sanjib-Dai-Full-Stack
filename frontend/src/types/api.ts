/**
 * API client and contract type definitions
 * @module Types/API
 * @description Interfaces for API endpoints, interceptors, and client configuration
 */

import type { UserRole } from './auth';
import type { ApiResponse, ApiError } from './common';

/** API endpoint definition for contract documentation */
export interface ApiEndpoint {
  /** URL path relative to base URL */
  path: string;
  /** HTTP method */
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  /** Whether authentication is required */
  requiresAuth: boolean;
  /** Allowed user roles (undefined means all authenticated roles) */
  roles?: UserRole[];
}

/** Request interceptor for modifying outgoing requests */
export interface RequestInterceptor {
  /**
   * Interceptor function called before each request
   * @param config - Current request configuration
   * @returns Modified request configuration or Promise resolving to it
   */
  onRequest: (config: ApiClientConfig) => ApiClientConfig | Promise<ApiClientConfig>;
  /**
   * Error handler for failed request interceptions
   * @param error - The error that occurred
   */
  onRequestError?: (error: unknown) => Promise<never>;
}

/** Response interceptor for processing incoming responses */
export interface ResponseInterceptor {
  /**
   * Interceptor function called on successful response
   * @param response - Successful API response
   * @returns Modified response data
   */
  onResponse: (response: ApiResponse<unknown>) => ApiResponse<unknown> | Promise<ApiResponse<unknown>>;
  /**
   * Interceptor function called on response error
   * @param error - API error object
   * @returns Modified error or re-thrown error
   */
  onResponseError: (error: ApiError) => ApiError | Promise<ApiError>;
}

/** Configuration options for the API client instance */
export interface ApiClientConfig {
  /** Base URL for all API requests */
  baseUrl: string;
  /** Request timeout in milliseconds */
  timeout: number;
  /** Default headers sent with every request */
  headers: Record<string, string>;
  /** Whether to include cookies/auth credentials */
  withCredentials: boolean;
}
