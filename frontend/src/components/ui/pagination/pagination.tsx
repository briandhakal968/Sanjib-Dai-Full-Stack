'use client'

import { useMemo, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react'

export interface PaginationProps {
  /** @description Current active page (1-indexed) */
  currentPage: number
  /** @description Total number of pages */
  totalPages: number
  /** @description Callback when page changes */
  onPageChange: (page: number) => void
  /** @description Total item count (for display) */
  totalItems?: number
  /** @description Page size for the selector */
  pageSize?: number
  /** @description Available page sizes */
  pageSizeOptions?: number[]
  /** @description Callback when page size changes */
  onPageSizeChange?: (size: number) => void
  /** @description Whether to show first/last buttons */
  showFirstLast?: boolean
  /** @description Number of sibling pages to show around current */
  siblingCount?: number
  /** @description Additional class names */
  className?: string
}

/**
 * Pagination component with page numbers, ellipsis, previous/next buttons, and page size selector.
 * Supports disabled states and total count display.
 */
export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  pageSize,
  pageSizeOptions = [10, 20, 50, 100],
  onPageSizeChange,
  showFirstLast = true,
  siblingCount = 1,
  className,
}: PaginationProps) {
  const pages = useMemo(() => {
    const totalNumbers = siblingCount * 2 + 5
    const totalBlocks = totalNumbers + 2

    if (totalPages <= totalBlocks) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }

    const leftSiblingIndex = Math.max(currentPage - siblingCount, 1)
    const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages)

    const showLeftDots = leftSiblingIndex > 2
    const showRightDots = rightSiblingIndex < totalPages - 1

    if (!showLeftDots && showRightDots) {
      const leftItemCount = 3 + 2 * siblingCount
      const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1)
      return [...leftRange, '...', totalPages]
    }

    if (showLeftDots && !showRightDots) {
      const rightItemCount = 3 + 2 * siblingCount
      const rightRange = Array.from({ length: rightItemCount }, (_, i) => totalPages - rightItemCount + i + 1)
      return [1, '...', ...rightRange]
    }

    const middleRange = Array.from({ length: rightSiblingIndex - leftSiblingIndex + 1 }, (_, i) => leftSiblingIndex + i)
    return [1, '...', ...middleRange, '...', totalPages]
  }, [currentPage, totalPages, siblingCount])

  const isFirstPage = currentPage === 1
  const isLastPage = currentPage === totalPages

  return (
    <nav
      className={cn('flex flex-col sm:flex-row items-center justify-between gap-4', className)}
      role="navigation"
      aria-label="Pagination"
    >
      {totalItems !== undefined && (
        <p className="text-sm text-gray-500">
          {totalItems} result{totalItems !== 1 ? 's' : ''}
        </p>
      )}

      <div className="flex items-center gap-1">
        {showFirstLast && (
          <PageButton
            onClick={() => onPageChange(1)}
            disabled={isFirstPage}
            aria-label="First page"
          >
            <ChevronsLeft className="h-4 w-4" />
          </PageButton>
        )}

        <PageButton
          onClick={() => onPageChange(currentPage - 1)}
          disabled={isFirstPage}
          aria-label="Previous page"
        >
          <ChevronLeft className="h-4 w-4" />
        </PageButton>

        {pages.map((page, index) => {
          if (page === '...') {
            return (
              <span
                key={`ellipsis-${index}`}
                className="flex h-9 w-9 items-center justify-center text-sm text-gray-400"
                aria-hidden="true"
              >
                ...
              </span>
            )
          }

          const pageNum = page as number
          const isActive = pageNum === currentPage

          return (
            <PageButton
              key={pageNum}
              onClick={() => onPageChange(pageNum)}
              active={isActive}
              aria-label={`Page ${pageNum}`}
              aria-current={isActive ? 'page' : undefined}
            >
              {pageNum}
            </PageButton>
          )
        })}

        <PageButton
          onClick={() => onPageChange(currentPage + 1)}
          disabled={isLastPage}
          aria-label="Next page"
        >
          <ChevronRight className="h-4 w-4" />
        </PageButton>

        {showFirstLast && (
          <PageButton
            onClick={() => onPageChange(totalPages)}
            disabled={isLastPage}
            aria-label="Last page"
          >
            <ChevronsRight className="h-4 w-4" />
          </PageButton>
        )}
      </div>

      {onPageSizeChange && pageSize && (
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <label htmlFor="page-size">Show</label>
          <select
            id="page-size"
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <span>per page</span>
        </div>
      )}
    </nav>
  )
}

Pagination.displayName = 'Pagination'

interface PageButtonProps {
  onClick: () => void
  disabled?: boolean
  active?: boolean
  children: ReactNode
  'aria-label'?: string
  'aria-current'?: 'page' | undefined
}

function PageButton({ onClick, disabled, active, children, ...props }: PageButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
        active
          ? 'bg-blue-600 text-white shadow-sm'
          : 'text-gray-700 hover:bg-gray-100',
        disabled && 'pointer-events-none opacity-50'
      )}
      tabIndex={disabled ? -1 : 0}
      {...props}
    >
      {children}
    </button>
  )
}
