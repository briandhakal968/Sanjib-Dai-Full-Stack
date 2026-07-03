'use client'

import { forwardRef, type ReactNode, type ComponentPropsWithoutRef } from 'react'
import * as PopoverPrimitive from '@radix-ui/react-popover'
import { cn } from '@/lib/cn'

export interface PopoverProps {
  /** @description Trigger element */
  children: ReactNode
}

/**
 * Popover built on Radix UI Popover primitive.
 * Supports side and align props with offset and collision handling.
 * Follows WAI-ARIA dialog pattern.
 */
export function Popover({ children }: PopoverProps) {
  return <PopoverPrimitive.Root>{children}</PopoverPrimitive.Root>
}

Popover.displayName = 'Popover'

export const PopoverTrigger = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof PopoverPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <PopoverPrimitive.Trigger
    ref={ref}
    className={cn('', className)}
    {...props}
  />
))

PopoverTrigger.displayName = 'PopoverTrigger'

export const PopoverContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>
>(
  (
    { className, align = 'center', sideOffset = 4, ...props },
    ref
  ) => (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        ref={ref}
        align={align}
        sideOffset={sideOffset}
        className={cn(
          'z-50 w-72 rounded-lg border border-gray-200 bg-white p-4 shadow-lg outline-none',
          'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
          'data-[side=top]:slide-in-from-bottom-2 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2',
          className
        )}
        role="dialog"
        aria-modal="false"
        {...props}
      />
    </PopoverPrimitive.Portal>
  )
)

PopoverContent.displayName = 'PopoverContent'

export const PopoverClose = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof PopoverPrimitive.Close>
>(({ className, ...props }, ref) => (
  <PopoverPrimitive.Close
    ref={ref}
    className={cn('', className)}
    {...props}
  />
))

PopoverClose.displayName = 'PopoverClose'
