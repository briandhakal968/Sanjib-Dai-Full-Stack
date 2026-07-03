'use client'

import { forwardRef, type ReactNode, type ComponentPropsWithoutRef } from 'react'
import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import { cn } from '@/lib/cn'

export interface TooltipProps {
  /** @description The element that triggers the tooltip */
  children: ReactNode
  /** @description Tooltip content text */
  content: ReactNode
  /** @description Side to display tooltip */
  side?: 'top' | 'right' | 'bottom' | 'left'
  /** @description Alignment on the side */
  align?: 'start' | 'center' | 'end'
  /** @description Delay before showing (ms) */
  delayDuration?: number
  /** @description Show arrow indicator */
  showArrow?: boolean
  /** @description Additional class names for content */
  className?: string
}

/**
 * Tooltip component built on Radix UI Tooltip primitive.
 * Supports side/align positioning, configurable delay, and arrow indicator.
 * Follows WAI-ARIA tooltip pattern (role="tooltip").
 */
export function Tooltip({
  children,
  content,
  side = 'top',
  align = 'center',
  delayDuration = 700,
  showArrow = true,
  className,
}: TooltipProps) {
  return (
    <TooltipPrimitive.Provider delayDuration={delayDuration}>
      <TooltipPrimitive.Root>
        <TooltipPrimitive.Trigger asChild>
          {children}
        </TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            side={side}
            align={align}
            sideOffset={4}
            className={cn(
              'z-50 overflow-hidden rounded-md bg-gray-900 px-3 py-1.5 text-xs text-white shadow-md',
              'animate-in fade-in-0 zoom-in-95',
              'data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
              'data-[side=bottom]:slide-in-from-top-1 data-[side=top]:slide-in-from-bottom-1',
              className
            )}
            role="tooltip"
          >
            {content}
            {showArrow && (
              <TooltipPrimitive.Arrow className="fill-gray-900" />
            )}
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  )
}

Tooltip.displayName = 'Tooltip'
