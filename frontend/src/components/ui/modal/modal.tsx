'use client'

import { forwardRef, useEffect, type ReactNode, type HTMLAttributes } from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'
import { X } from 'lucide-react'

export const modalVariants = cva(
  'fixed left-1/2 top-1/2 z-50 flex w-full -translate-x-1/2 -translate-y-1/2 flex-col rounded-xl bg-white p-6 shadow-xl focus:outline-none max-h-[90vh] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]',
  {
    variants: {
      size: {
        sm: 'max-w-sm',
        md: 'max-w-md',
        lg: 'max-w-lg',
        xl: 'max-w-xl',
        '2xl': 'max-w-3xl',
        '3xl': 'max-w-5xl',
        full: 'mx-4 max-w-[calc(100%-2rem)]',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
)

export interface ModalProps
  extends VariantProps<typeof modalVariants> {
  /** @description Controls modal visibility */
  open: boolean
  /** @description Callback when open state changes */
  onOpenChange: (open: boolean) => void
  /** @description Modal title (required for accessibility) */
  title: string
  /** @description Optional description for screen readers */
  description?: string
  /** @description Modal content */
  children: ReactNode
  /** @description Show close button (default: true) */
  showClose?: boolean
  /** @description Additional class for content */
  className?: string
  /** @description Additional class for the close button */
  closeClassName?: string
}

/**
 * Modal dialog built on Radix UI Dialog primitive.
 * Includes focus trap, escape key dismissal, backdrop click close, scroll lock, and animated entry/exit.
 * Follows WAI-ARIA dialog pattern.
 */
export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  size,
  showClose = true,
  className,
  closeClassName,
}: ModalProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={cn(
            'fixed inset-0 z-40 bg-black/50 backdrop-blur-sm',
            'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0'
          )}
        />
        <DialogPrimitive.Content
          className={cn(modalVariants({ size }), className)}
          role="dialog"
          aria-modal="true"
        >
          <div className="flex shrink-0 items-start justify-between mb-4">
            <div>
              <DialogPrimitive.Title className="text-lg font-semibold text-gray-900">
                {title}
              </DialogPrimitive.Title>
              {description && (
                <DialogPrimitive.Description className="mt-1 text-sm text-gray-500">
                  {description}
                </DialogPrimitive.Description>
              )}
            </div>
            {showClose && (
              <DialogPrimitive.Close
                className={cn(
                  'rounded-lg p-1.5 text-white bg-yellow hover:bg-yellow transition-colors focus:outline-none focus:ring-2 focus:ring-yellow',
                  closeClassName,
                )}
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </DialogPrimitive.Close>
            )}
          </div>
          <div className="flex-1 overflow-y-auto pr-1 -mr-1">
            {children}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

Modal.displayName = 'Modal'

export interface ModalCloseProps extends HTMLAttributes<HTMLButtonElement> {
  children?: ReactNode
}

export const ModalClose = forwardRef<HTMLButtonElement, ModalCloseProps>(
  ({ className, children, ...props }, ref) => (
    <DialogPrimitive.Close
      ref={ref}
      className={cn('', className)}
      {...props}
    >
      {children || <X className="h-4 w-4" />}
    </DialogPrimitive.Close>
  )
)

ModalClose.displayName = 'ModalClose'
