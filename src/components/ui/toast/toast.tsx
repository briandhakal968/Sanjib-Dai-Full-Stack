'use client'

import { forwardRef, type ReactNode, type ComponentPropsWithoutRef } from 'react'
import * as ToastPrimitive from '@radix-ui/react-toast'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react'

export const toastVariants = cva(
  'group pointer-events-auto relative flex w-full items-center gap-3 overflow-hidden rounded-lg border p-4 shadow-lg transition-all data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-80 data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full',
  {
    variants: {
      variant: {
        success: 'border-green-200 bg-green-50 text-green-900',
        error: 'border-red-200 bg-red-50 text-red-900',
        warning: 'border-blue-200 bg-blue-50 text-blue-900',
        info: 'border-blue-200 bg-blue-50 text-blue-900',
      },
    },
    defaultVariants: {
      variant: 'info',
    },
  }
)

const iconMap = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
}

export interface ToastProps
  extends VariantProps<typeof toastVariants> {
  /** @description Toast title */
  title: string
  /** @description Toast description/message */
  description?: string
  /** @description Whether toast is open */
  open: boolean
  /** @description Callback when open state changes */
  onOpenChange: (open: boolean) => void
  /** @description Auto-dismiss duration in ms (default: 5000) */
  duration?: number
  /** @description Show close button */
  showClose?: boolean
  /** @description Additional action element (button) */
  action?: ReactNode
  /** @description Additional class names */
  className?: string
}

/**
 * Toast notification built on Radix UI Toast primitive.
 * Supports success, error, warning, and info variants with auto-dismiss and stacking.
 * Follows WAI-ARIA live region pattern (role="status").
 */
export function Toast({
  title,
  description,
  open,
  onOpenChange,
  variant = 'info',
  duration = 5000,
  showClose = true,
  action,
  className,
}: ToastProps) {
  const Icon = iconMap[variant || 'info']

  return (
    <ToastPrimitive.Root
      open={open}
      onOpenChange={onOpenChange}
      duration={duration}
      className={cn(toastVariants({ variant }), className)}
      role="status"
      aria-live="polite"
    >
      <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
      <div className="flex-1 grid gap-0.5">
        <ToastPrimitive.Title className="text-sm font-semibold">
          {title}
        </ToastPrimitive.Title>
        {description && (
          <ToastPrimitive.Description className="text-sm opacity-90">
            {description}
          </ToastPrimitive.Description>
        )}
      </div>
      {action}
      {showClose && (
        <ToastPrimitive.Close
          className="shrink-0 rounded-md p-1 text-current opacity-50 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Close notification"
        >
          <X className="h-4 w-4" />
        </ToastPrimitive.Close>
      )}
    </ToastPrimitive.Root>
  )
}

Toast.displayName = 'Toast'

export interface ToastViewportProps {
  /** @description Position of the toast stack */
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center'
  /** @description Additional class names */
  className?: string
}

const positions = {
  'top-right': 'fixed top-0 right-0',
  'top-left': 'fixed top-0 left-0',
  'bottom-right': 'fixed bottom-0 right-0',
  'bottom-left': 'fixed bottom-0 left-0',
  'top-center': 'fixed top-0 left-1/2 -translate-x-1/2',
  'bottom-center': 'fixed bottom-0 left-1/2 -translate-x-1/2',
}

export const ToastViewport = forwardRef<HTMLOListElement, ToastViewportProps>(
  ({ position = 'bottom-right', className }, ref) => (
    <ToastPrimitive.Viewport
      ref={ref}
      className={cn(
        'fixed z-[100] flex max-h-screen w-full flex-col-reverse gap-2 p-4 sm:max-w-[420px]',
        positions[position],
        className
      )}
    />
  )
)

ToastViewport.displayName = 'ToastViewport'

export const ToastProvider = ToastPrimitive.Provider
export const ToastAction = ToastPrimitive.Action
