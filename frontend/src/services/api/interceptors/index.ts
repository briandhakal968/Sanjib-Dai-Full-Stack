/**
 * Request and response interceptor classes for the Axios HTTP client
 * @module Services/Interceptors
 */

import {
  type AxiosResponse,
  type InternalAxiosRequestConfig,
  AxiosError,
} from 'axios';
import type { ApiError, ApiResponse } from '@/types/common';

/** Key used to store the CSRF token in localStorage */
const CSRf_TOKEN_KEY = 'sc_csrf_token';

/** Key used by Zustand persist middleware for the auth store */
const AUTH_STORE_KEY = 'sc_auth_store';

/** Prefix for bearer token authorization header values */
const TOKEN_PREFIX = 'Bearer ';

/** Development mode flag used to gate logging */
const IS_DEV: boolean = process.env.NODE_ENV === 'development';

/**
 * Generates a v4-style UUID for unique request identification
 * @returns A random UUID string
 */
function generateRequestId(): string {
  const hex = (): string => Math.floor(Math.random() * 0x10000).toString(16).padStart(4, '0');
  return `${hex()}${hex()}-${hex()}-${hex()}-${hex()}-${hex()}${hex()}${hex()}`;
}

/**
 * Reads the CSRF token from browser storage, or creates a new one if absent.
 * In server-side environments an empty string is returned.
 * @returns The current CSRF token value
 */
function getCSRFToken(): string {
  if (typeof window === 'undefined') return '';
  let token = localStorage.getItem(CSRf_TOKEN_KEY);
  if (!token) {
    token = generateRequestId();
    localStorage.setItem(CSRf_TOKEN_KEY, token);
  }
  return token;
}

/**
 * Retrieves the persisted JWT access token from the Zustand auth store.
 * @returns The stored token or null
 */
function getAccessToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(AUTH_STORE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { state?: { token?: string } };
    return parsed.state?.token ?? null;
  } catch {
    return null;
  }
}

/**
 * Collection of request interceptor functions that enrich outgoing HTTP requests.
 */
export class RequestInterceptor {
  /**
   * Injects the JWT access token into the Authorization header if available.
   * @param config - The outgoing request configuration
   * @returns The modified configuration with auth header
   */
  addAuthToken(config: InternalAxiosRequestConfig): InternalAxiosRequestConfig {
    const skipAuth = (config as InternalAxiosRequestConfig & { skipAuth?: boolean }).skipAuth;
    if (skipAuth) return config;

    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `${TOKEN_PREFIX}${token}`;
    }
    return config;
  }

  /**
   * Attaches the CSRF token to the request header for state-changing methods.
   * @param config - The outgoing request configuration
   * @returns The modified configuration with CSRF header
   */
  addCSRFToken(config: InternalAxiosRequestConfig): InternalAxiosRequestConfig {
    const skipCSRF = (config as InternalAxiosRequestConfig & { skipCSRF?: boolean }).skipCSRF;
    if (skipCSRF) return config;

    const method = config.method?.toUpperCase() ?? 'GET';
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
      config.headers['X-CSRF-Token'] = getCSRFToken();
    }
    return config;
  }

  /**
   * Assigns a unique identifier to each outgoing request for tracing and debugging.
   * @param config - The outgoing request configuration
   * @returns The modified configuration with a request ID header
   */
  addRequestId(config: InternalAxiosRequestConfig): InternalAxiosRequestConfig {
    config.headers['X-Request-ID'] = generateRequestId();
    return config;
  }

  /**
   * Logs outgoing request details in development mode.
   * @param config - The outgoing request configuration
   */
  logRequest(config: InternalAxiosRequestConfig): void {
    if (!IS_DEV) return;
    const { method, url, headers } = config;
    console.log(
      `[API →] ${method?.toUpperCase()} ${url ?? ''}`,
      { requestId: headers['X-Request-ID'] },
    );
  }
}

/**
 * Collection of response interceptor functions that normalize responses and handle errors.
 */
export class ResponseInterceptor {
  /**
   * Normalizes a successful Axios response into the standard ApiResponse shape.
   * If the response data already conforms to ApiResponse it is returned as-is.
   * @param response - The raw Axios response
   * @returns The normalized ApiResponse payload
   */
  handleSuccess<T>(response: AxiosResponse<ApiResponse<T>>): AxiosResponse<ApiResponse<T>> {
    if (response.data && typeof response.data === 'object' && 'success' in response.data) {
      return response;
    }
    response.data = {
      success: true,
      message: 'Request completed successfully',
      data: response.data as unknown as T,
    } as ApiResponse<T>;
    return response;
  }

  /**
   * Transforms an unknown error into a standardized ApiError structure.
   * Handles Axios errors, network failures, and unexpected exceptions.
   * @param error - The error to transform
   * @returns A properly shaped ApiError object
   */
  handleError(error: unknown): ApiError {
    if (error instanceof AxiosError) {
      const serverError = error.response?.data as Record<string, unknown> | undefined;
      if (serverError && typeof serverError === 'object') {
        return {
          code: (serverError.code as string) ?? 'SERVER_ERROR',
          message: (serverError.message as string) ?? error.message ?? 'An unexpected error occurred',
          errors: serverError.errors as Record<string, string[]> | undefined,
        };
      }

      if (error.code === AxiosError.ERR_NETWORK) {
        return {
          code: 'NETWORK_ERROR',
          message: 'Server is not responding. Please try again in a moment.',
        };
      }

      if (error.code === AxiosError.ECONNABORTED) {
        return {
          code: 'TIMEOUT_ERROR',
          message: 'The request timed out. Please try again.',
        };
      }

      return {
        code: 'HTTP_ERROR',
        message: error.message ?? `HTTP ${error.response?.status ?? 'Unknown'} error`,
      };
    }

    if (error instanceof Error) {
      return {
        code: 'CLIENT_ERROR',
        message: error.message,
      };
    }

    return {
      code: 'UNKNOWN_ERROR',
      message: 'An unexpected error occurred',
    };
  }

  /**
   * Handles 401 Unauthorized errors by triggering the token refresh flow.
   * Currently dispatches a custom event that the auth store listens to.
   * @param error - The Axios error to evaluate
   * @returns True if the error was an auth error and was handled
   */
  handleUnauthorized(error: AxiosError): boolean {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('auth:unauthorized', { detail: error }));
      }
      return true;
    }
    return false;
  }

  /**
   * Determines whether an error stems from a network failure and logs it.
   * @param error - The error to evaluate
   * @returns True if the error is a network error
   */
  handleNetworkError(error: unknown): boolean {
    if (error instanceof AxiosError && error.code === AxiosError.ERR_NETWORK) {
      this.logError(error);
      return true;
    }
    return false;
  }

  /**
   * Logs response or error details during development.
   * @param payload - Either a successful AxiosResponse or an error to log
   */
  logError(payload: AxiosResponse | AxiosError | unknown): void {
    if (!IS_DEV) return;

    if (payload instanceof AxiosError) {
      const status = payload.response?.status ?? 'NETWORK';
      console.warn(
        `[API ←] ${payload.config?.method?.toUpperCase()} ${payload.config?.url ?? ''}`,
        { status, message: payload.message },
      );
    } else if (payload instanceof AxiosError) {
      console.warn('[API ←] Network Error', payload.message);
    }
  }
}

/** Singleton request interceptor instance */
export const requestInterceptor = new RequestInterceptor();

/** Singleton response interceptor instance */
export const responseInterceptor = new ResponseInterceptor();
