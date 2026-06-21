'use client'

import { forwardRef, type ReactNode } from 'react'
import * as TabsPrimitive from '@radix-ui/react-tabs'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'

export const tabsListVariants = cva(
  'inline-flex items-center',
  {
    variants: {
      variant: {
        underline: 'border-b border-gray-200 gap-0',
        pills: 'gap-1 rounded-lg bg-gray-100 p-1',
        segmented: 'gap-0 rounded-lg border border-gray-200 p-0.5',
      },
    },
    defaultVariants: {
      variant: 'underline',
    },
  }
)

export const tabsTriggerVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        underline:
          'px-4 py-2.5 text-gray-500 border-b-2 border-transparent data-[state=active]:text-navy-700 data-[state=active]:border-navy-600 -mb-px',
        pills:
          'rounded-md px-3 py-1.5 text-gray-500 data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm',
        segmented:
          'rounded-md px-3 py-1.5 text-gray-500 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-sm',
      },
    },
    defaultVariants: {
      variant: 'underline',
    },
  }
)

export interface TabsProps {
  /** @description Default active tab value */
  defaultValue?: string
  /** @description Controlled active tab value */
  value?: string
  /** @description Callback when active tab changes */
  onValueChange?: (value: string) => void
  /** @description Tabs style variant */
  variant?: 'underline' | 'pills' | 'segmented'
  /** @description Children: TabsList and TabsContent */
  children: ReactNode
  /** @description Additional class names */
  className?: string
}

export interface Tab {
  /** @description Tab value identifier */
  value: string
  /** @description Tab label text */
  label: string
  /** @description Optional icon element */
  icon?: ReactNode
  /** @description Whether tab is disabled */
  disabled?: boolean
}

export interface TabContent {
  /** @description Tab value this content belongs to */
  value: string
  /** @description Content to render */
  children: ReactNode
}

/**
 * Tabs built on Radix UI Tabs primitive.
 * Supports underline, pills, and segmented variants with full keyboard navigation (arrow keys).
 * Follows WAI-ARIA tabs pattern.
 *
 * @example
 * <Tabs variant="pills" defaultValue="tab1">
 *   <TabsList tabs={[{ value: 'tab1', label: 'Tab 1' }, { value: 'tab2', label: 'Tab 2' }]} />
 *   <TabsContent items={[{ value: 'tab1', children: 'Content 1' }, { value: 'tab2', children: 'Content 2' }]} />
 * </Tabs>
 */
export function Tabs({
  defaultValue,
  value,
  onValueChange,
  variant = 'underline',
  children,
  className,
}: TabsProps) {
  return (
    <TabsPrimitive.Root
      defaultValue={defaultValue}
      value={value}
      onValueChange={onValueChange}
      className={cn('w-full', className)}
    >
      {children}
    </TabsPrimitive.Root>
  )
}

Tabs.displayName = 'Tabs'

export interface TabsListProps {
  /** @description Array of tab definitions */
  tabs: Tab[]
  /** @description Tabs style variant */
  variant?: 'underline' | 'pills' | 'segmented'
  /** @description Additional class names */
  className?: string
}

export const TabsList = forwardRef<HTMLDivElement, TabsListProps>(
  ({ tabs, variant = 'underline', className }, ref) => (
    <TabsPrimitive.List
      ref={ref}
      className={cn(tabsListVariants({ variant }), className)}
      role="tablist"
      aria-orientation="horizontal"
    >
      {tabs.map((tab) => (
        <TabsPrimitive.Trigger
          key={tab.value}
          value={tab.value}
          disabled={tab.disabled}
          className={cn(tabsTriggerVariants({ variant }))}
          role="tab"
          aria-selected="false"
          tabIndex={0}
        >
          {tab.icon && (
            <span className="mr-2 h-4 w-4 shrink-0" aria-hidden="true">{tab.icon}</span>
          )}
          {tab.label}
        </TabsPrimitive.Trigger>
      ))}
    </TabsPrimitive.List>
  )
)

TabsList.displayName = 'TabsList'

export interface TabsContentProps {
  /** @description Array of tab content items */
  items: TabContent[]
  /** @description Additional class names */
  className?: string
}

export const TabsContent = forwardRef<HTMLDivElement, TabsContentProps>(
  ({ items, className }, ref) => (
    <>
      {items.map((item) => (
        <TabsPrimitive.Content
          key={item.value}
          value={item.value}
          ref={ref}
          className={cn(
            'mt-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-500',
            'data-[state=inactive]:hidden',
            className
          )}
          role="tabpanel"
          tabIndex={0}
        >
          {item.children}
        </TabsPrimitive.Content>
      ))}
    </>
  )
)

TabsContent.displayName = 'TabsContent'
