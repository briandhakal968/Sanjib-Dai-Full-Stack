'use client'

import { type ReactNode } from 'react'
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/cn'
import { AlertTriangle, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const dialogOverlayVariants = cva(
  'fixed inset-0 z-40 bg-black/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0'
)

export const dialogContentVariants = cva(
  'fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white p-6 shadow-xl focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]'
)

export interface DialogProps {
  /** @description Controls dialog visibility */
  open: boolean
  /** @description Callback when open state changes */
  onOpenChange: (open: boolean) => void
  /** @description Dialog title */
  title: string
  /** @placement Dialog description */
  description?: string
  /** @description Dialog variant */
  variant?: 'confirm' | 'alert' | 'destructive'
  /** @description Confirm button label */
  confirmLabel?: string
  /** @description Cancel button label */
  cancelLabel?: string
  /** @description Callback on confirm */
  onConfirm?: () => void
  /** @description Callback on cancel */
  onCancel?: () => void
  /** @description Custom content (replaces default confirm/cancel) */
  children?: ReactNode
  /** @description Additional class names */
  className?: string
}

/**
 * Alert dialog built on Radix UI Alert Dialog primitive.
 * Supports confirm, alert, and destructive variants.
 * Follows WAI-ARIA alertdialog pattern.
 */
export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  variant = 'confirm',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
  children,
  className,
}: DialogProps) {
  return (
    <AlertDialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <AlertDialogPrimitive.Portal>
        <AlertDialogPrimitive.Overlay className={cn(dialogOverlayVariants())} />
        <AlertDialogPrimitive.Content
          className={cn(dialogContentVariants(), className)}
          role="alertdialog"
          aria-modal="true"
        >
          {children || (
            <>
              <div className="flex items-start gap-4">
                {(variant === 'alert' || variant === 'destructive') && (
                  <div
                    className={cn(
                      'flex h-10 w-10 shrink-0 items-center justify-center rounded-full',
                      variant === 'destructive' ? 'bg-red-100' : 'bg-blue-100'
                    )}
                    aria-hidden="true"
                  >
                    {variant === 'destructive' ? (
                      <AlertTriangle className="h-5 w-5 text-red-600" />
                    ) : (
                      <Info className="h-5 w-5 text-blue-600" />
                    )}
                  </div>
                )}
                <div className="flex-1">
                  <AlertDialogPrimitive.Title className="text-lg font-semibold text-gray-900">
                    {title}
                  </AlertDialogPrimitive.Title>
                  {description && (
                    <AlertDialogPrimitive.Description className="mt-1 text-sm text-gray-500">
                      {description}
                    </AlertDialogPrimitive.Description>
                  )}
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <AlertDialogPrimitive.Cancel asChild>
                  <Button variant="outline" onClick={onCancel}>
                    {cancelLabel}
                  </Button>
                </AlertDialogPrimitive.Cancel>
                <AlertDialogPrimitive.Action asChild>
                  <Button
                    variant={variant === 'destructive' ? 'danger' : 'primary'}
                    onClick={onConfirm}
                  >
                    {confirmLabel}
                  </Button>
                </AlertDialogPrimitive.Action>
              </div>
            </>
          )}
        </AlertDialogPrimitive.Content>
      </AlertDialogPrimitive.Portal>
    </AlertDialogPrimitive.Root>
  )
}

Dialog.displayName = 'Dialog'
