'use client';

import { type ReactNode, useState, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { navigationConfig } from '@/config/navigation';
import { ChevronDown } from 'lucide-react';

interface NavMenuProps {
  /** Optional CSS class name */
  className?: string;
}

export function NavMenu({}: NavMenuProps): ReactNode {
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = (label: string): void => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setActiveDropdown(label);
  };

  const handleMouseLeave = (): void => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const isActive = (href: string): boolean => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const activeClass = 'text-[#FD4620]';

  return (
    <ul className="flex items-center gap-1">
      {navigationConfig.main.map((item) => {
        const hasDropdown =
          Array.isArray(item.children) && item.children.length > 0;
        const isDropdownOpen = activeDropdown === item.label;

        return (
          <li
            key={item.label}
            className="relative"
            onMouseEnter={() => handleMouseEnter(item.label)}
            onMouseLeave={handleMouseLeave}
          >
            <Link
              href={item.href}
              className={cn(
                'relative flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider text-black transition-colors after:absolute after:bottom-1 after:left-3 after:h-0.5 after:w-[calc(100%-24px)] after:origin-left after:scale-x-0 after:bg-[#FD4620] after:transition-transform after:duration-300 hover:text-[#FD4620] hover:after:scale-x-100',
                isActive(item.href) && [activeClass, 'after:scale-x-100'],
              )}
              {...(hasDropdown ? { 'aria-expanded': isDropdownOpen, 'aria-haspopup': true } as Record<string, unknown> : {})}
            >
              {item.label}
              {hasDropdown && (
                <ChevronDown
                  className={cn(
                    'h-3 w-3 transition-transform duration-200',
                    isDropdownOpen && 'rotate-180',
                  )}
                  aria-hidden="true"
                />
              )}
            </Link>

            {hasDropdown && isDropdownOpen && (
              <div
                className="absolute left-0 top-full z-50 mt-0 min-w-[200px] rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg"
                onMouseEnter={() => handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
                role="menu"
              >
                {item.children!.map((child) => {
                  const isChildActive = isActive(child.href);
                  return (
                    <Link
                      key={child.label}
                      href={child.href}
                      className={cn(
                        'block rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                        isChildActive
                          ? 'text-[#FD4620]'
                          : 'text-gray-700 hover:bg-gray-50 hover:text-[#FD4620]',
                      )}
                      role="menuitem"
                      {...(child.isExternal
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                    >
                      {child.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
