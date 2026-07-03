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
      // Setting Content-Type to 'multipart/form-data' (without boundary)
      // tells Axios to auto-generate the boundary and append it to the header.
      // Without this, the shared instance default 'application/json' is used
      // and the server cannot parse the multipart body.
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
   * Server-side request implementation using node:https with a fresh agent.
   * The default undici fetch hits ECONNRESET on shared hosting load balancers,
   * so we use node:https directly with agent:false and retry logic.
   * Axios can have connection issues in some Node environments, so we
   * completely bypass it for server-side data fetching.
   */
  private async requestWithFetch<T>(config: ExtendedRequestConfig): Promise<ApiResponse<T>> {
    const baseURL = axiosInstance.defaults.baseURL ;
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

    const finalUrl = url.toString();
    const method = (config.method ?? 'GET').toUpperCase();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(config.headers as Record<string, string> | undefined),
    };
    const body = config.data ? JSON.stringify(config.data) : undefined;

    const { request } = await import('node:https');
    const { request: httpRequest } = await import('node:http');
    const isHttps = finalUrl.startsWith('https://');

    const attempt = (n: number): Promise<ApiResponse<T>> => {
      const doRequest = (): Promise<ApiResponse<T>> =>
        new Promise<ApiResponse<T>>((resolve, reject) => {
          const lib = isHttps ? request : httpRequest;
          const req = lib(
            finalUrl,
            { method, headers, agent: false },
            (res: import('node:http').IncomingMessage) => {
              const chunks: Buffer[] = [];
              res.on('data', (c: Buffer) => chunks.push(c));
              res.on('end', () => {
                if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) {
                  try {
                    resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')) as ApiResponse<T>);
                  } catch (e) {
                    reject(e);
                  }
                } else {
                  reject(new Error(`HTTP ${res.statusCode}: ${res.statusMessage ?? ''}`));
                }
              });
              res.on('error', reject);
            },
          );
          req.on('error', reject);
          if (body) req.write(body);
          req.end();
        });

      return doRequest().catch(async (err): Promise<ApiResponse<T>> => {
        if (n < 2) {
          await new Promise<void>((r) => setTimeout(r, 200 * (n + 1)));
          return attempt(n + 1);
        }
        throw err;
      });
    };

    try {
      return await attempt(0);
    } catch (error: unknown) {
      throw errorHandler.handle(error);
    }
  }
}

/** Singleton API client instance for use across all service endpoints */
export const apiClient = new ApiClient();
