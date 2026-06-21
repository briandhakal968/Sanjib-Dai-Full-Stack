/**
 * Preconfigured Axios instance with interceptors, retry logic, and CSRF protection
 * @module Services/AxiosInstance
 */

import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
  AxiosError,
} from 'axios';
import { requestInterceptor, responseInterceptor } from '@/services/api/interceptors';

/** Laravel API base URL. */
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8000';

/** Maximum number of retry attempts for failed 5xx requests */
const MAX_RETRIES = 0;

/** Base delay between retries in milliseconds (doubles with exponential backoff) */
const RETRY_BASE_DELAY = 1000;

/** Connection timeout in milliseconds */
const REQUEST_TIMEOUT = 8000;

/** HTTP status codes that trigger automatic retry */
const RETRYABLE_STATUS_CODES: ReadonlySet<number> = new Set([502, 503, 504]);

/**
 * Determines whether a given axios error is eligible for automatic retry
 * @param error - The error to evaluate
 * @returns True if the error is retryable
 */
function isRetryableError(error: AxiosError): boolean {
  if (error.code === AxiosError.ECONNABORTED) {
    return true;
  }
  if (error.response && RETRYABLE_STATUS_CODES.has(error.response.status)) {
    return true;
  }
  return !error.response && Boolean(error.isAxiosError);
}

/**
 * Attaches retry metadata to the request config for tracking retry attempts
 * @param config - The outgoing request configuration
 * @returns Configuration with retry count initialized
 */
function withRetryCount(config: InternalAxiosRequestConfig): InternalAxiosRequestConfig {
  const configWithRetry = config as InternalAxiosRequestConfig & { _retryCount?: number };
  configWithRetry._retryCount = 0;
  return configWithRetry;
}

/**
 * Creates the preconfigured Axios instance for the Yakspirit Adventures API
 */
function createAxiosInstance(): AxiosInstance {
  const instance: AxiosInstance = axios.create({
    baseURL: API_BASE_URL,
    timeout: REQUEST_TIMEOUT,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    withCredentials: false,
  });

  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const enrichedConfig = requestInterceptor.addAuthToken(config);
      const configWithCsrf = requestInterceptor.addCSRFToken(enrichedConfig);
      const configWithId = requestInterceptor.addRequestId(configWithCsrf);
      requestInterceptor.logRequest(configWithId);
      return withRetryCount(configWithId);
    },
    (error: unknown) => Promise.reject(error),
  );

  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      responseInterceptor.logError(response);
      return responseInterceptor.handleSuccess(response);
    },
    async (error: unknown) => {
      if (error instanceof AxiosError) {
        responseInterceptor.logError(error);

        if (responseInterceptor.handleUnauthorized(error)) {
          return Promise.reject(error);
        }

        const config = error.config as InternalAxiosRequestConfig & { _retryCount?: number } | undefined;

        if (config && isRetryableError(error) && (config._retryCount ?? 0) < MAX_RETRIES) {
          config._retryCount = (config._retryCount ?? 0) + 1;
          const delay = RETRY_BASE_DELAY * Math.pow(2, config._retryCount - 1);
          await new Promise<void>((resolve) => setTimeout(resolve, delay));
          return instance(config);
        }
      }

      return Promise.reject(responseInterceptor.handleError(error));
    },
  );

  return instance;
}

/** Singleton Axios instance configured for the application */
export const axiosInstance: AxiosInstance = createAxiosInstance();

/**
 * Creates an AbortController-based cancel token and returns it alongside the axios instance.
 * Used for canceling in-flight requests (e.g., when a component unmounts).
 * @returns Object containing the signal and a cancel function
 */
export function createCancelToken(): { signal: AbortSignal; cancel: () => void } {
  const controller = new AbortController();
  return {
    signal: controller.signal,
    cancel: () => controller.abort(),
  };
}

/**
 * Axios request configuration extensions accepted by the API client.
 */
export interface ExtendedRequestConfig extends AxiosRequestConfig {
  /** Whether to skip the auth token injection for this request */
  skipAuth?: boolean;
  /** Whether to skip CSRF token injection for this request */
  skipCSRF?: boolean;
}
