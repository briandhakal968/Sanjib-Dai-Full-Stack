/**
 * Dynamic CMS menu renderer
 * @module Components/CMS/DynamicMenu
 * @description Renders a navigation menu from CMS data with nested items,
 * active state based on current route, and responsive behavior:
 * desktop dropdown, mobile accordion.
 */

'use client';

import { useState, useCallback, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import type { DynamicMenu as DynamicMenuType, MenuItem } from '@/types/cms';
import { LoadingState } from '@/components/ui/loading-state';
import { ErrorState } from '@/components/ui/error-state';
import { ChevronDown, Menu, X } from 'lucide-react';

export interface DynamicMenuProps {
  /** @description The CMS menu data to render */
  menu: DynamicMenuType | null;
  /** @description Whether the menu data is loading */
  isLoading?: boolean;
  /** @description Error object if data fetch failed */
  error?: Error | null;
  /** @description Layout orientation */
  orientation?: 'horizontal' | 'vertical';
  /** @description Additional class names */
  className?: string;
  /** @description Callback when a menu item is clicked */
  onItemClick?: () => void;
}

/**
 * Recursively checks if any child of a menu item matches the current path.
 */
function isChildActive(item: MenuItem, pathname: string): boolean {
  if (item.url === pathname) return true;
  if (item.children) {
    return item.children.some((child) => isChildActive(child, pathname));
  }
  return false;
}

/**
 * Renders a single menu item with hover/focus states and active highlighting.
 * Supports nested children rendered as dropdown submenus.
 */
function MenuItemLink({
  item,
  pathname,
  isMobile,
  onItemClick,
  depth = 0,
}: {
  item: MenuItem;
  pathname: string;
  isMobile: boolean;
  onItemClick?: () => void;
  depth?: number;
}): ReactNode {
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;
  const isActive = item.url === pathname;
  const childActive = hasChildren && isChildActive(item, pathname);

  const handleClick = useCallback((): void => {
    if (isMobile && hasChildren) {
      setIsOpen((prev) => !prev);
    } else {
      onItemClick?.();
    }
  }, [isMobile, hasChildren, onItemClick]);

  const content = (
    <div className="flex items-center gap-1.5">
      <span>{item.label}</span>
      {hasChildren && (
        <ChevronDown
          className={cn(
            'h-3.5 w-3.5 transition-transform duration-200',
            isOpen && 'rotate-180',
          )}
          aria-hidden="true"
        />
      )}
    </div>
  );

  return (
    <li className={cn(isMobile && 'flex flex-col')}>
      <div className="relative">
        {item.url && !(isMobile && hasChildren) ? (
          <Link
            href={item.url}
            target={item.target}
            className={cn(
              'flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
              isActive
                ? 'text-blue-600 bg-blue-50'
                : childActive
                  ? 'text-blue-600'
                  : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100',
              depth > 0 && 'pl-6',
            )}
            aria-current={isActive ? 'page' : undefined}
            onClick={onItemClick}
          >
            {content}
          </Link>
        ) : (
          <button
            type="button"
            onClick={handleClick}
            className={cn(
              'flex w-full items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
              isActive
                ? 'text-blue-600 bg-blue-50'
                : childActive
                  ? 'text-blue-600'
                  : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100',
              depth > 0 && 'pl-6',
            )}
            aria-expanded={isOpen}
            aria-current={isActive ? 'page' : undefined}
          >
            {content}
          </button>
        )}
      </div>

      {hasChildren && (
        <ul
          className={cn(
            'overflow-hidden transition-all duration-200',
            isMobile
              ? cn(isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0')
              : 'invisible absolute left-0 top-full z-20 min-w-[200px] rounded-lg border border-gray-200 bg-white p-1.5 shadow-lg opacity-0 transition-all group-hover:visible group-hover:opacity-100',
          )}
          role="menu"
        >
          {item.children!.map((child) => (
            <MenuItemLink
              key={child.id}
              item={child}
              pathname={pathname}
              isMobile={isMobile}
              onItemClick={onItemClick}
              depth={depth + 1}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

/**
 * Renders a full CMS navigation menu.
 * Desktop: horizontal bar with dropdown children.
 * Mobile: collapsible accordion list with hamburger toggle.
 */
export function DynamicMenu({
  menu,
  isLoading = false,
  error = null,
  orientation = 'horizontal',
  className,
  onItemClick,
}: DynamicMenuProps): ReactNode {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (isLoading) {
    return (
      <nav className={cn('', className)} role="navigation" aria-label="Menu loading">
        <LoadingState variant="skeleton" skeletonType="text" skeletonCount={1} />
      </nav>
    );
  }

  if (error) {
    return <ErrorState message="Failed to load menu." error={error} className={className} />;
  }

  if (!menu || !menu.items || menu.items.length === 0) {
    return null;
  }

  const isVertical = orientation === 'vertical';

  return (
    <nav
      className={cn('relative', className)}
      role="navigation"
      aria-label={menu.name}
    >
      {/* Mobile toggle */}
      <button
        type="button"
        onClick={() => setMobileOpen(!mobileOpen)}
        className={cn(
          'flex items-center justify-center rounded-md p-2 text-gray-700 transition-colors hover:bg-gray-100',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
          'md:hidden',
        )}
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={mobileOpen}
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Desktop menu */}
      <ul
        className={cn(
          'hidden md:flex',
          isVertical ? 'flex-col' : 'flex-row items-center gap-1',
        )}
        role="menubar"
      >
        {menu.items.map((item) => (
          <div key={item.id} className={cn(!isVertical && 'relative group')}>
            <MenuItemLink
              item={item}
              pathname={pathname}
              isMobile={false}
              onItemClick={onItemClick}
            />
          </div>
        ))}
      </ul>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="absolute left-0 right-0 top-full z-30 mt-1 rounded-lg border border-gray-200 bg-white p-2 shadow-lg md:hidden">
          <ul className="flex flex-col gap-0.5" role="menu">
            {menu.items.map((item) => (
              <MenuItemLink
                key={item.id}
                item={item}
                pathname={pathname}
                isMobile
                onItemClick={() => {
                  setMobileOpen(false);
                  onItemClick?.();
                }}
              />
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
