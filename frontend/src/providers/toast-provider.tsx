/**
 * ToastProvider using Radix Toast primitive
 * @module Providers/ToastProvider
 * @description Configures and renders the toast viewport. Exposes the useToast
 * hook for triggering notifications from anywhere in the component tree.
 */

'use client';

import {
  createContext,
  useContext,
  useCallback,
  useState,
  type ReactNode,
} from 'react';
import {
  ToastProvider as RadixToastProvider,
  ToastViewport as RadixToastViewport,
} from '@/components/ui/toast';

/** Supported toast severity levels */
type ToastVariant = 'success' | 'error' | 'warning' | 'info';

/** Internal toast descriptor */
interface ToastItem {
  /** Unique toast identifier */
  id: string;
  /** Toast title */
  title: string;
  /** Optional description/message */
  description?: string;
  /** Visual severity */
  variant: ToastVariant;
  /** Auto-dismiss duration in milliseconds (default: 5000) */
  duration: number;
}

/** Public shape of the toast context */
interface ToastContextValue {
  /** Displays a toast notification */
  toast: (options: {
    title: string;
    description?: string;
    variant?: ToastVariant;
    duration?: number;
  }) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

/** Counter for generating unique toast IDs */
let toastCounter = 0;

/**
 * Generates a unique ID for each toast.
 */
function generateId(): string {
  toastCounter += 1;
  return `toast-${toastCounter}-${Date.now()}`;
}

interface ToastProviderProps {
  /** Application component tree */
  children: ReactNode;
}

/**
 * Provides toast notification capabilities to the component tree.
 * Renders a viewport positioned at the top-right corner of the viewport.
 *
 * @example
 * ```tsx
 * <ToastProvider>
 *   <App />
 * </ToastProvider>
 * ```
 */
export function ToastProvider({ children }: ToastProviderProps): ReactNode {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = useCallback(
    ({
      title,
      description,
      variant = 'info',
      duration = 5000,
    }: {
      title: string;
      description?: string;
      variant?: ToastVariant;
      duration?: number;
    }): void => {
      const id = generateId();
      setToasts((prev) => [
        ...prev,
        { id, title, description, variant, duration },
      ]);
    },
    [],
  );

  const removeToast = useCallback((id: string): void => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toast: addToast }}>
      <RadixToastProvider>
        {children}
        {toasts.map((item) => (
          <ToastItemComponent
            key={item.id}
            item={item}
            onClose={() => removeToast(item.id)}
          />
        ))}
        <RadixToastViewport position="top-right" />
      </RadixToastProvider>
    </ToastContext.Provider>
  );
}

/**
 * Internal component that renders a single toast using the Radix UI Toast primitive.
 */
import { Toast } from '@/components/ui/toast';

function ToastItemComponent({
  item,
  onClose,
}: {
  item: ToastItem;
  onClose: () => void;
}): ReactNode {
  const [open, setOpen] = useState(true);

  const handleOpenChange = useCallback(
    (newOpen: boolean): void => {
      setOpen(newOpen);
      if (!newOpen) {
        // Allow exit animation to complete before removing from state
        setTimeout(onClose, 300);
      }
    },
    [onClose],
  );

  return (
    <Toast
      open={open}
      onOpenChange={handleOpenChange}
      title={item.title}
      description={item.description}
      variant={item.variant}
      duration={item.duration}
    />
  );
}

/**
 * Hook to trigger toast notifications from any component within ToastProvider.
 *
 * @returns An object with a `toast` method.
 * @throws If used outside of ToastProvider.
 *
 * @example
 * ```tsx
 * const { toast } = useToast();
 * toast({ title: 'Booking confirmed', variant: 'success' });
 * ```
 */
export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
