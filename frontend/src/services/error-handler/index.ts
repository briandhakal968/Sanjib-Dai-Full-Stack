/**
 * Centralized error handler for transforming and categorizing application errors
 * @module Services/ErrorHandler
 */

import { AxiosError } from 'axios';
import type { ApiError } from '@/types/common';

/** Shape of a human-readable error result after handler processing */
export interface HandledError {
  /** Public-facing error message */
  message: string;
  /** Optional machine-readable error code */
  code?: string;
  /** Optional field-level validation errors keyed by field name */
  fields?: Record<string, string[]>;
}

/** Development-mode logging flag */
const IS_DEV: boolean = process.env.NODE_ENV === 'development';

/**
 * Type guard that checks whether a value is a plain object with a `message` property.
 * @param value - The value to check
 * @returns True if the value looks like an Error-shaped object
 */
function isErrorLike(value: unknown): value is { message: string; code?: string } {
  return (
    typeof value === 'object' &&
    value !== null &&
    'message' in value &&
    typeof (value as Record<string, unknown>).message === 'string'
  );
}

/**
 * Type guard that checks whether a value conforms to the ApiError interface.
 * @param value - The value to check
 * @returns True if the value satisfies ApiError shape
 */
function isApiError(value: unknown): value is ApiError {
  return (
    typeof value === 'object' &&
    value !== null &&
    'code' in value &&
    'message' in value &&
    typeof (value as Record<string, unknown>).code === 'string' &&
    typeof (value as Record<string, unknown>).message === 'string'
  );
}

/**
 * Utility class for categorizing, transforming, and logging errors across the application.
 * Provides type-safe narrowing methods and a unified error-to-message pipeline.
 */
export class ErrorHandler {
  /**
   * Processes an unknown error into a standardized HandledError result.
   * Performs progressive type narrowing to extract the most useful information.
   * @param error - The raw error (any shape)
   * @returns A normalized HandledError with message, optional code, and optional field errors
   */
  handle(error: unknown): HandledError {
    if (this.isApiError(error)) {
      return {
        message: error.message,
        code: error.code,
        fields: error.errors,
      };
    }

    if (error instanceof AxiosError) {
      const data = error.response?.data as Record<string, unknown> | undefined;

      if (data && isApiError(data)) {
        return {
          message: data.message,
          code: data.code,
          fields: data.errors,
        };
      }

      if (error.code === AxiosError.ERR_NETWORK) {
        return {
          message: 'Server is not responding. Please try again in a moment.',
          code: 'NETWORK_ERROR',
        };
      }

      if (error.code === AxiosError.ECONNABORTED) {
        return {
          message: 'The request took too long to complete. Please try again.',
          code: 'TIMEOUT_ERROR',
        };
      }

      return {
        message: error.message ?? 'An unexpected error occurred during the request.',
        code: error.response?.status ? `HTTP_${error.response.status}` : 'HTTP_ERROR',
      };
    }

    if (error instanceof TypeError) {
      return {
        message: error.message,
        code: 'TYPE_ERROR',
      };
    }

    if (isErrorLike(error)) {
      return {
        message: error.message,
        code: error.code ?? 'ERROR',
      };
    }

    return {
      message: 'An unexpected error occurred. Please try again.',
      code: 'UNKNOWN_ERROR',
    };
  }

  /**
   * Determines whether an error is a network connectivity failure.
   * @param error - The error to evaluate
   * @returns True if the error is network-related
   */
  isNetworkError(error: unknown): boolean {
    if (error instanceof AxiosError) {
      return error.code === AxiosError.ERR_NETWORK;
    }
    if (this.isApiError(error)) {
      return error.code === 'NETWORK_ERROR';
    }
    return false;
  }

  /**
   * Determines whether an error is an authentication / authorization failure.
   * @param error - The error to evaluate
   * @returns True if the error is auth-related
   */
  isAuthError(error: unknown): boolean {
    if (error instanceof AxiosError) {
      return error.response?.status === 401 || error.response?.status === 403;
    }
    if (this.isApiError(error)) {
      return error.code === 'UNAUTHORIZED' || error.code === 'FORBIDDEN';
    }
    return false;
  }

  /**
   * Determines whether an error stems from request validation.
   * @param error - The error to evaluate
   * @returns True if the error is a validation failure
   */
  isValidationError(error: unknown): boolean {
    if (error instanceof AxiosError) {
      return error.response?.status === 422;
    }
    if (this.isApiError(error)) {
      return error.code === 'VALIDATION_ERROR' || Boolean(error.errors);
    }
    return false;
  }

  /**
   * Determines whether an error is a server-side failure (5xx).
   * @param error - The error to evaluate
   * @returns True if the error is a server error
   */
  isServerError(error: unknown): boolean {
    if (error instanceof AxiosError) {
      const status = error.response?.status;
      return status !== undefined && status >= 500 && status < 600;
    }
    if (this.isApiError(error)) {
      return error.code === 'SERVER_ERROR';
    }
    return false;
  }

  /**
   * Extracts a human-readable message from an error without requiring a full handle() call.
   * @param error - The error to extract a message from
   * @returns A human-readable error message string
   */
  getErrorMessage(error: unknown): string {
    return this.handle(error).message;
  }

  /**
   * Logs error details to the console in development mode with optional context label.
   * @param error - The error to log
   * @param context - Optional context string describing where the error occurred
   */
  logError(error: unknown, context?: string): void {
    if (!IS_DEV) return;

    const prefix = context ? `[Error:${context}]` : '[Error]';
    // Always log a readable representation of the error. Using a separate
    // console.error argument can render as `{}` for some object shapes
    // (e.g. non-plain objects or objects with non-enumerable properties).
    const readable = (() => {
      if (error instanceof Error) return `${error.name}: ${error.message}`;
      if (typeof error === 'object' && error !== null) {
        try {
          return JSON.stringify(error);
        } catch {
          return Object.prototype.toString.call(error);
        }
      }
      return String(error);
    })();
    console.error(`${prefix} ${readable}`);

    if (this.isApiError(error)) {
      console.error(`${prefix} Code:`, error.code, 'Message:', error.message);
      if (error.errors) {
        console.error(`${prefix} Field Errors:`, error.errors);
      }
    } else if (error instanceof AxiosError) {
      console.error(`${prefix} Axios Error:`, {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
        url: error.config?.url,
      });
    } else if (error instanceof Error && error.stack) {
      console.error(`${prefix} Stack:`, error.stack);
    }
  }

  /**
   * Type-safe narrowing check for ApiError shape.
   * @param error - The error to check
   * @returns True if the value is an ApiError
   */
  private isApiError(error: unknown): error is ApiError {
    return isApiError(error);
  }
}

/** Singleton error handler instance for use across the application */
export const errorHandler = new ErrorHandler();
