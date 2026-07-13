'use client'

import { type ReactNode, Fragment } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/cn'
import { ChevronRight, Home } from 'lucide-react'

export interface BreadcrumbItem {
  /** @description Display label */
  label: string
  /** @description Optional href for link */
  href?: string
}

export interface BreadcrumbProps {
  /** @description Array of breadcrumb items */
  items: BreadcrumbItem[]
  /** @description Custom separator icon */
  separator?: ReactNode
  /** @description Show home icon on first item */
  showHomeIcon?: boolean
  /** @description Max items before collapsing on mobile */
  maxItems?: number
  /** @description Additional class names */
  className?: string
}

/**
 * Breadcrumb navigation component with separator icon, collapse on mobile, and optional home icon.
 * Follows WAI-ARIA breadcrumb pattern (role="navigation", aria-label="Breadcrumb").
 */
export function Breadcrumb({
  items,
  separator = <ChevronRight className="h-4 w-4" />,
  showHomeIcon = true,
  maxItems = 2,
  className,
}: BreadcrumbProps) {
  const shouldCollapse = items.length > maxItems + 1
  const visibleItems = shouldCollapse
    ? [items[0], ...items.slice(-maxItems)]
    : items

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn('', className)}
    >
      <ol className="flex items-center gap-1 text-sm text-gray-500" role="list">
        {shouldCollapse ? (
          <>
            <BreadcrumbItemRender
              item={items[0]}
              isFirst
              showHomeIcon={showHomeIcon}
              separator={separator}
            />
            <li className="flex items-center gap-1">
              <span className="text-gray-400" aria-hidden="true">...</span>
              <span className="sr-only">More items</span>
              {separator}
            </li>
            {items.slice(-maxItems).map((item, index) => (
              <BreadcrumbItemRender
                key={`${item.label}-${index}`}
                item={item}
                isLast={index === maxItems - 1}
                separator={separator}
              />
            ))}
          </>
        ) : (
          items.map((item, index) => (
            <BreadcrumbItemRender
              key={`${item.label}-${index}`}
              item={item}
              isFirst={index === 0}
              isLast={index === items.length - 1}
              showHomeIcon={showHomeIcon}
              separator={separator}
            />
          ))
        )}
      </ol>
    </nav>
  )
}

Breadcrumb.displayName = 'Breadcrumb'

interface BreadcrumbItemRenderProps {
  item: BreadcrumbItem
  isFirst?: boolean
  isLast?: boolean
  showHomeIcon?: boolean
  separator: ReactNode
}

function BreadcrumbItemRender({
  item,
  isFirst,
  isLast,
  showHomeIcon,
  separator,
}: BreadcrumbItemRenderProps) {
  const content = (
    <span className="flex items-center gap-1.5">
      {isFirst && showHomeIcon && (
        <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      {item.label}
    </span>
  )

  return (
    <li className="flex items-center gap-1">
      {!isFirst && separator}
      {item.href && !isLast ? (
        <Link
          href={item.href}
          className="flex items-center gap-1.5 rounded-md px-1.5 py-0.5 transition-colors hover:text-gray-700 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          {content}
        </Link>
      ) : (
        <span
          className={cn(
            'flex items-center gap-1.5 px-1.5 py-0.5',
            isLast && 'font-medium text-gray-900'
          )}
          aria-current={isLast ? 'page' : undefined}
        >
          {content}
        </span>
      )}
    </li>
  )
}
