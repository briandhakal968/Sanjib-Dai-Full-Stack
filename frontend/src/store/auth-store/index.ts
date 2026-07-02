/**
 * Authentication state management store using Zustand
 * @module Store/AuthStore
 */

import { create } from 'zustand';
import { persist, type PersistOptions } from 'zustand/middleware';
import type { User, LoginRequest, AuthResponse } from '@/types/auth';
import { UserRole } from '@/types/auth';
import { authService } from '@/services/endpoints/auth';
import { errorHandler } from '@/services/error-handler';

/** Key used for localStorage persistence */
const STORAGE_KEY = 'sc_auth_store';

/** Idle timeout in milliseconds. After this much inactivity the session is auto-cleared. */
export const IDLE_TIMEOUT_MS = 10 * 60 * 1000; // 10 minutes

/** Interface defining the authentication slice of the global state */
export interface AuthState {
  /** Currently authenticated user, or null if not logged in */
  user: User | null;
  /** JWT access token */
  token: string | null;
  /** Whether the user is currently authenticated */
  isAuthenticated: boolean;
  /** Timestamp (ms since epoch) of the last user activity. Used to enforce an idle timeout. */
  lastActivityAt: number;
  /** Whether an async auth operation is in progress */
  isLoading: boolean;
  /** Human-readable error message from the last failed operation */
  error: string | null;
}

/** Interface defining all actions available on the auth store */
export interface AuthActions {
  /**
   * Authenticates a user with email and password credentials.
   * On success, persists tokens and user data to storage.
   * @param data - Login credentials
   */
  login: (data: LoginRequest) => Promise<void>;

  /**
   * Logs out the current user, clears tokens, and resets state.
   */
  logout: () => Promise<void>;

  /**
   * Updates the authenticated user's profile on the server and locally.
   * @param data - Partial user data to update
   */
  updateProfile: (data: Partial<User>) => Promise<void>;

  /**
   * Directly sets the user object in state (e.g., after profile fetch).
   * @param user - The user object to set
   */
  setUser: (user: User) => void;

  /**
   * Clears the current error message from state.
   */
  clearError: () => void;

  /**
   * Marks the user as active right now. Resets the idle timer. Should be called
   * from any client component that observes user activity (mouse, keyboard, etc.).
   */
  recordActivity: () => void;

  /**
   * Initializes the store by checking for a stored token.
   * Called on application startup to restore admin sessions.
   */
  initialize: () => Promise<void>;
}

/** Combined type for the auth store */
export type AuthStore = AuthState & AuthActions;

/** Persist configuration for the auth store */
const persistConfig: PersistOptions<AuthStore> = {
  name: STORAGE_KEY,
  partialize: (state: AuthStore) =>
    ({
      token: state.token,
      user: state.user,
      isAuthenticated: state.isAuthenticated,
      lastActivityAt: state.lastActivityAt,
    }) as AuthStore,
};

/**
 * Creates the Zustand auth store with persistence middleware.
 * Manages authentication state for admin users only.
 */
export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      // ── Initial State ─────────────────────────────────────────────
      user: null,
      token: null,
      isAuthenticated: false,
      lastActivityAt: 0,
      isLoading: false,
      error: null,

      // ── Actions ───────────────────────────────────────────────────

      /**
       * Authenticates the user with email/password credentials.
       * Stores tokens and user data on success, sets error on failure.
       */
      login: async (data: LoginRequest): Promise<void> => {
        set({ isLoading: true, error: null });
        try {
          const response = await authService.login(data);
          const auth: AuthResponse = response.data;
          set({
            user: auth.user,
            token: auth.token,
            isAuthenticated: true,
            lastActivityAt: Date.now(),
            isLoading: false,
            error: null,
          });
        } catch (error: unknown) {
          set({
            isLoading: false,
            error: errorHandler.getErrorMessage(error),
          });
          throw error;
        }
      },

      /**
       * Logs out the user by calling the server endpoint and clearing local state.
       * Always resets auth state even if the server call fails.
       */
      logout: async (): Promise<void> => {
        set({ isLoading: true });
        try {
          await authService.logout();
        } finally {
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            lastActivityAt: 0,
            isLoading: false,
            error: null,
          });
        }
      },

      /**
       * Updates the user's profile and syncs the local state.
       */
      updateProfile: async (data: Partial<User>): Promise<void> => {
        set({ isLoading: true, error: null });
        try {
          const response = await authService.updateProfile(data);
          set({
            user: response.data,
            isLoading: false,
          });
        } catch (error: unknown) {
          set({
            isLoading: false,
            error: errorHandler.getErrorMessage(error),
          });
          throw error;
        }
      },

      /**
       * Directly replaces the user object in state without a server call.
       */
      setUser: (user: User): void => {
        set({ user });
      },

      /**
       * Clears the error field in state.
       */
      clearError: (): void => {
        set({ error: null });
      },

      /**
       * Records that the user is active right now. Resets the idle timer. Any
       * client component that observes user activity (mouse, keyboard, scroll,
       * touch) should call this to keep the session alive.
       */
      recordActivity: (): void => {
        const state = get();
        if (!state.isAuthenticated) return;
        // Throttle writes — only update if more than a second has passed since
        // the last recorded activity. This avoids re-renders on every mouse move.
        if (Date.now() - state.lastActivityAt < 1000) return;
        set({ lastActivityAt: Date.now() });
      },

      /**
       * Called on app initialization to restore an existing session.
       * If the persisted lastActivityAt is older than the idle timeout, the
       * session is cleared so the user must log in again.
       */
      initialize: async (): Promise<void> => {
        const state = get();
        if (!state.isAuthenticated) return;
        const idleFor = Date.now() - state.lastActivityAt;
        if (idleFor > IDLE_TIMEOUT_MS) {
          // Session expired while the tab was closed / inactive. Clear it.
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            lastActivityAt: 0,
            isLoading: false,
            error: null,
          });
        } else {
          // Touch the activity timestamp so the timer resets from "now".
          set({ lastActivityAt: Date.now() });
        }
      },
    }),
    persistConfig,
  ),
);

/**
 * Computed-like selector: returns true if the current user has the Admin role.
 */
export const selectIsAdmin = (state: AuthStore): boolean =>
  state.user?.role === UserRole.ADMIN;
