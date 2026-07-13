/**
 * UI state management store using Zustand
 * @module Store/UIStore
 */

import { create } from 'zustand';

/** Supported visual themes */
export type Theme = 'light' | 'dark' | 'system';

/** Severity levels for toast notifications */
export type ToastType = 'success' | 'error' | 'warning' | 'info';

/** A transient toast notification displayed to the user */
export interface Toast {
  /** Unique toast identifier */
  id: string;
  /** The message to display */
  message: string;
  /** Visual severity/type */
  type: ToastType;
  /** Duration in milliseconds before auto-dismiss (0 = no auto-dismiss) */
  duration: number;
  /** ISO 8601 creation timestamp */
  createdAt: string;
}

/** A persisted user notification */
export interface AppNotification {
  /** Unique notification identifier */
  id: string;
  /** Notification title */
  title: string;
  /** Notification body text */
  message: string;
  /** Whether the notification has been read */
  isRead: boolean;
  /** Optional deep-link URL */
  link?: string;
  /** ISO 8601 creation timestamp */
  createdAt: string;
}

/** Modal dialog descriptor */
export interface ModalConfig {
  /** Unique modal identifier */
  id: string;
  /** Modal component name or identifier to render */
  component: string;
  /** Props passed to the modal component */
  props?: Record<string, unknown>;
  /** Whether the modal is closable by clicking the backdrop */
  closable?: boolean;
}

/** Counter for generating unique IDs */
let idCounter = 0;

/**
 * Generates a monotonically increasing unique ID string.
 * @returns A unique ID in the format "ui-<number>"
 */
function generateId(): string {
  idCounter += 1;
  return `ui-${idCounter}-${Date.now()}`;
}

/** Interface defining the UI slice of the global state */
export interface UIState {
  /** Whether the sidebar navigation is expanded */
  sidebarOpen: boolean;
  /** Whether the mobile navigation menu is visible */
  mobileMenuOpen: boolean;
  /** The current visual theme */
  theme: Theme;
  /** Array of active toast notifications */
  toasts: Toast[];
  /** Stack of open modal dialogs (last = topmost) */
  modals: ModalConfig[];
  /** Array of persisted user notifications */
  notifications: AppNotification[];
}

/** Interface defining all actions available on the UI store */
export interface UIActions {
  /** Toggles the sidebar open/closed state */
  toggleSidebar: () => void;

  /** Toggles the mobile menu open/closed state */
  toggleMobileMenu: () => void;

  /**
   * Sets the visual theme for the application.
   * @param theme - The theme to apply
   */
  setTheme: (theme: Theme) => void;

  /**
   * Displays a transient toast notification.
   * @param message - The message text
   * @param type - The toast severity type
   * @param duration - Duration in ms before auto-dismiss (default 5000)
   */
  addToast: (message: string, type?: ToastType, duration?: number) => void;

  /**
   * Removes a toast notification by its ID.
   * @param id - The toast ID to remove
   */
  removeToast: (id: string) => void;

  /**
   * Opens a modal dialog and pushes it onto the modal stack.
   * @param component - The modal component identifier
   * @param props - Optional props to pass to the modal
   * @param closable - Whether the modal can be dismissed via backdrop click
   */
  openModal: (component: string, props?: Record<string, unknown>, closable?: boolean) => void;

  /**
   * Closes the topmost modal dialog.
   */
  closeModal: () => void;

  /**
   * Adds a new user notification to the list.
   * @param title - Notification title
   * @param message - Notification body
   * @param link - Optional deep-link URL
   */
  addNotification: (title: string, message: string, link?: string) => void;

  /**
   * Marks a specific notification as read.
   * @param id - The notification ID
   */
  markNotificationRead: (id: string) => void;

  /**
   * Removes all notifications from state.
   */
  clearNotifications: () => void;
}

/** Combined type for the UI store */
export type UIStore = UIState & UIActions;

/** Initial state factory for the UI store */
const initialUIState: UIState = {
  sidebarOpen: true,
  mobileMenuOpen: false,
  theme: 'system',
  toasts: [],
  modals: [],
  notifications: [],
};

/**
 * Creates the Zustand UI store.
 * Manages sidebar/mobile menu toggles, theme selection, toast notifications,
 * modal dialog stack, and persisted user notifications.
 */
export const useUIStore = create<UIStore>()((set) => ({
  // ── Initial State ────────────────────────────────────────────────
  ...initialUIState,

  // ── Actions ──────────────────────────────────────────────────────

  /**
   * Toggles the sidebar expand/collapse state.
   */
  toggleSidebar: (): void => {
    set((state) => ({ sidebarOpen: !state.sidebarOpen }));
  },

  /**
   * Toggles the mobile menu visibility.
   */
  toggleMobileMenu: (): void => {
    set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen }));
  },

  /**
   * Sets the application theme.
   */
  setTheme: (theme: Theme): void => {
    set({ theme });
  },

  /**
   * Displays a new toast notification with the given parameters.
   */
  addToast: (message: string, type: ToastType = 'info', duration: number = 5000): void => {
    const toast: Toast = {
      id: generateId(),
      message,
      type,
      duration,
      createdAt: new Date().toISOString(),
    };
    set((state) => ({ toasts: [...state.toasts, toast] }));
  },

  /**
   * Removes a toast by its ID.
   */
  removeToast: (id: string): void => {
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
  },

  /**
   * Opens a new modal and pushes it onto the stack.
   */
  openModal: (component: string, props?: Record<string, unknown>, closable: boolean = true): void => {
    const modal: ModalConfig = {
      id: generateId(),
      component,
      props,
      closable,
    };
    set((state) => ({ modals: [...state.modals, modal] }));
  },

  /**
   * Pops the topmost modal off the stack.
   */
  closeModal: (): void => {
    set((state) => ({ modals: state.modals.slice(0, -1) }));
  },

  /**
   * Adds a new user notification.
   */
  addNotification: (title: string, message: string, link?: string): void => {
    const notification: AppNotification = {
      id: generateId(),
      title,
      message,
      isRead: false,
      link,
      createdAt: new Date().toISOString(),
    };
    set((state) => ({ notifications: [notification, ...state.notifications] }));
  },

  /**
   * Marks a notification as read by its ID.
   */
  markNotificationRead: (id: string): void => {
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, isRead: true } : n,
      ),
    }));
  },

  /**
   * Clears all stored notifications.
   */
  clearNotifications: (): void => {
    set({ notifications: [] });
  },
}));
