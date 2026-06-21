/**
 * Typed API client wrapping Axios with standardized request methods
 * @module Services/ApiClient
 */

import {
  type AxiosResponse,
  AxiosError,
} from 'axios';
import type { ApiResponse } from '@/types/common';
import type { ApiError } from '@/types/common';
import { axiosInstance, type ExtendedRequestConfig } from '@/services/api/axios-instance';
import { errorHandler } from '@/services/error-handler';

/**
 * Typed API client that wraps Axios methods and enforces the ApiResponse<T> contract.
 * Every method returns a standardized response or throws a normalized ApiError.
 */
export class ApiClient {
  /**
   * Performs an HTTP GET request.
   * @typeParam T - The expected response data shape
   * @param url - The request URL path
   * @param config - Optional Axios request configuration overrides
   * @returns A promise resolving to ApiResponse<T>
   * @throws ApiError on request failure
   */
  async get<T>(url: string, config?: ExtendedRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>({ method: 'GET', url, ...config });
  }

  /**
   * Performs an HTTP POST request.
   * @typeParam T - The expected response data shape
   * @param url - The request URL path
   * @param data - The request body payload
   * @param config - Optional Axios request configuration overrides
   * @returns A promise resolving to ApiResponse<T>
   * @throws ApiError on request failure
   */
  async post<T>(url: string, data?: unknown, config?: ExtendedRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>({ method: 'POST', url, data, ...config });
  }

  /**
   * Performs an HTTP PUT request.
   * @typeParam T - The expected response data shape
   * @param url - The request URL path
   * @param data - The request body payload
   * @param config - Optional Axios request configuration overrides
   * @returns A promise resolving to ApiResponse<T>
   * @throws ApiError on request failure
   */
  async put<T>(url: string, data?: unknown, config?: ExtendedRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>({ method: 'PUT', url, data, ...config });
  }

  /**
   * Performs an HTTP PATCH request.
   * @typeParam T - The expected response data shape
   * @param url - The request URL path
   * @param data - The request body payload
   * @param config - Optional Axios request configuration overrides
   * @returns A promise resolving to ApiResponse<T>
   * @throws ApiError on request failure
   */
  async patch<T>(url: string, data?: unknown, config?: ExtendedRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>({ method: 'PATCH', url, data, ...config });
  }

  /**
   * Performs an HTTP DELETE request.
   * @typeParam T - The expected response data shape
   * @param url - The request URL path
   * @param config - Optional Axios request configuration overrides
   * @returns A promise resolving to ApiResponse<T>
   * @throws ApiError on request failure
   */
  async delete<T>(url: string, config?: ExtendedRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>({ method: 'DELETE', url, ...config });
  }

  /**
   * Uploads a file or form data with progress tracking support.
   * @typeParam T - The expected response data shape
   * @param url - The upload URL path
   * @param formData - The FormData payload to upload
   * @param onProgress - Optional callback receiving upload progress (0-100)
   * @param config - Optional additional Axios request configuration
   * @returns A promise resolving to ApiResponse<T>
   * @throws ApiError on upload failure
   */
  async upload<T>(
    url: string,
    formData: FormData,
    onProgress?: (progress: number) => void,
    config?: ExtendedRequestConfig,
  ): Promise<ApiResponse<T>> {
    return this.request<T>({
      method: 'POST',
      url,
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (progressEvent: { loaded: number; total?: number }) => {
        if (onProgress && progressEvent.total) {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(percent);
        }
      },
      ...config,
    });
  }

  /**
   * Core request dispatcher that executes the HTTP call and normalizes the response.
   * @typeParam T - The expected response data shape
   * @param config - The complete Axios request configuration
   * @returns A promise resolving to ApiResponse<T>
   * @throws ApiError on request failure
   */
  private async request<T>(config: ExtendedRequestConfig): Promise<ApiResponse<T>> {
    if (process.env.NEXT_PHASE === 'phase-production-build') {
      throw new Error('API calls are disabled during static page generation.');
    }

    if (typeof window === 'undefined') {
      return this.requestWithFetch<T>(config);
    }

    try {
      const response: AxiosResponse<ApiResponse<T>> = await axiosInstance(config);
      return response.data;
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        const serverData = error.response?.data as ApiError | undefined;
        if (serverData && 'code' in serverData && 'message' in serverData) {
          throw serverData;
        }
      }
      throw errorHandler.handle(error);
    }
  }

  /**
   * Server-side request implementation using native fetch.
   * Axios can have connection issues in some Node environments, so fetch is used
   * for server components and server-side data fetching.
   */
  private async requestWithFetch<T>(config: ExtendedRequestConfig): Promise<ApiResponse<T>> {
    const baseURL = axiosInstance.defaults.baseURL ?? 'http://localhost:8000';
    const url = new URL(config.url ?? '', baseURL);

    if (config.params != null && typeof config.params === 'object') {
      Object.entries(config.params).forEach(([key, value]) => {
        if (value == null) return;
        if (Array.isArray(value)) {
          value.forEach((item) => url.searchParams.append(key, String(item)));
        } else {
          url.searchParams.set(key, String(value));
        }
      });
    }

    const controller = new AbortController();
    const timeoutMs = config.timeout ?? axiosInstance.defaults.timeout ?? 8000;
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(url.toString(), {
        method: config.method ?? 'GET',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          ...(config.headers as Record<string, string> | undefined),
        },
        body: config.data ? JSON.stringify(config.data) : undefined,
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return (await response.json()) as ApiResponse<T>;
    } catch (error: unknown) {
      throw errorHandler.handle(error);
    } finally {
      clearTimeout(timeoutId);
    }
  }
}

/** Singleton API client instance for use across all service endpoints */
export const apiClient = new ApiClient();
