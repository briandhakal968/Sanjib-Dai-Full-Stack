'use client'

import { forwardRef, type ReactNode } from 'react'
import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/cn'
import { ChevronDown } from 'lucide-react'

export const accordionVariants = cva('divide-y', {
  variants: {
    variant: {
      default: 'divide-gray-200 rounded-lg border border-gray-200 bg-white',
      bordered: 'divide-gray-200 rounded-lg border-2 border-gray-200 bg-white',
      ghost: 'divide-gray-100 border-0 bg-transparent',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export interface AccordionProps {
  /** @description Component type: 'single' | 'multiple' */
  type?: 'single' | 'multiple'
  /** @description Controlled value(s) */
  value?: string | string[]
  /** @description Default expanded value(s) */
  defaultValue?: string | string[]
  /** @description Callback when value changes */
  onValueChange?: (value: string | string[]) => void
  /** @description Accordion style variant */
  variant?: 'default' | 'bordered' | 'ghost'
  /** @description Collapse others when one opens (single mode only) */
  collapsible?: boolean
  /** @description Accordion items */
  children: ReactNode
  /** @description Additional class names */
  className?: string
}

export interface AccordionItem {
  /** @description Unique value for the item */
  value: string
  /** @description Trigger/header content */
  trigger: ReactNode
  /** @description Panel content */
  children: ReactNode
  /** @description Whether item is disabled */
  disabled?: boolean
}

/**
 * Accordion built on Radix UI Accordion primitive.
 * Supports single and multiple expansion modes, chevron animation, and style variants.
 * Follows WAI-ARIA accordion pattern.
 */
export function Accordion({
  type = 'single',
  value,
  defaultValue,
  onValueChange,
  variant = 'default',
  collapsible = true,
  children,
  className,
}: AccordionProps) {
  const classNames = cn(accordionVariants({ variant }), className)

  if (type === 'multiple') {
    return (
      <AccordionPrimitive.Root
        type="multiple"
        value={value as string[] | undefined}
        defaultValue={defaultValue as string[] | undefined}
        onValueChange={onValueChange as ((value: string[]) => void) | undefined}
        className={classNames}
      >
        {children}
      </AccordionPrimitive.Root>
    )
  }

  return (
    <AccordionPrimitive.Root
      type="single"
      value={value as string | undefined}
      defaultValue={defaultValue as string | undefined}
      onValueChange={onValueChange as ((value: string) => void) | undefined}
      collapsible={collapsible}
      className={classNames}
    >
      {children}
    </AccordionPrimitive.Root>
  )
}

Accordion.displayName = 'Accordion'

export interface AccordionItemProps {
  /** @description Item value (must match an AccordionItem value) */
  item: AccordionItem
  /** @description Additional class names */
  className?: string
}

export const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ item, className }, ref) => (
    <AccordionPrimitive.Item
      ref={ref}
      value={item.value}
      disabled={item.disabled}
      className={cn('group', className)}
    >
      <AccordionPrimitive.Header className="flex">
        <AccordionPrimitive.Trigger
          className={cn(
            'flex flex-1 items-center justify-between py-4 px-5 text-sm font-medium text-gray-900 transition-colors',
            'hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500',
            'disabled:cursor-not-allowed disabled:opacity-50',
            'data-[state=open]:text-navy-600'
          )}
          aria-expanded="false"
        >
          {item.trigger}
          <ChevronDown
            className={cn(
              'h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200',
              'group-data-[state=open]:rotate-180'
            )}
            aria-hidden="true"
          />
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
      <AccordionPrimitive.Content
        className={cn(
          'overflow-hidden text-sm text-gray-600',
          'data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up'
        )}
      >
        <div className="px-5 pb-4 pt-0">
          {item.children}
        </div>
      </AccordionPrimitive.Content>
    </AccordionPrimitive.Item>
  )
)

AccordionItem.displayName = 'AccordionItem'
