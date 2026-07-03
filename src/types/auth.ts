/**
 * Authentication and authorization type definitions
 * @module Types/Auth
 * @description Interfaces for admin user management and login.
 */

/** System user roles with hierarchical permissions */
export enum UserRole {
  ADMIN = 'admin',
  AGENT = 'agent',
  STAFF = 'staff',
}

/** Authenticated user profile */
export interface User {
  /** Unique user identifier */
  id: string;
  /** User email address (used as login identifier) */
  email: string;
  /** User's first/given name */
  firstName: string;
  /** User's last/family name */
  lastName: string;
  /** User phone number with country code */
  phone?: string;
  /** User role for authorization */
  role: UserRole;
  /** URL to user avatar image */
  avatar?: string;
  /** ISO 8601 account creation timestamp */
  createdAt: string;
}

/** Login request payload */
export interface LoginRequest {
  /** User email address */
  email: string;
  /** User password */
  password: string;
  /** Whether to persist the session across browser sessions */
  rememberMe?: boolean;
}

/** Authentication response containing tokens and user data */
export interface AuthResponse {
  /** Authenticated user profile */
  user: User;
  /** JWT access token */
  token: string;
  /** Token expiration time in seconds from issuance */
  expiresIn: number;
}
