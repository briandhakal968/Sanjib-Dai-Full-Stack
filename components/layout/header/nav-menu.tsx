'use client';

import { type ReactNode, useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { navigationConfig } from '@/config/navigation';
import { Routes } from '@/constants/routes';
import { ChevronDown } from 'lucide-react';
import { AboutMegaMenu } from './about-mega-menu';
import { TrekkingMegaMenu } from './trekking-mega-menu';
import { PeakClimbingMegaMenu } from './peak-climbing-mega-menu';
import { MountainBikingMegaMenu } from './mountain-biking-mega-menu';
import { TibetMegaMenu } from './tibet-mega-menu';
import { OtherTripsMegaMenu } from './other-trips-mega-menu';
import { MegaMenuPreloader } from './mega-menu-preloader';

interface NavMenuProps {
  /** Optional CSS class name */
  className?: string;
  /** Whether the page has been scrolled */
  scrolled?: boolean;
}

interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; isExternal?: boolean }[];
  groups?: { title?: string; links: { label: string; href: string; isExternal?: boolean }[] }[];
  hasMegaMenu?: boolean;
}

export function NavMenu({ scrolled }: NavMenuProps): ReactNode {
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

  const closeDropdown = (): void => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setActiveDropdown(null);
  };

  // Close any open dropdown whenever the route changes (after navigation).
  useEffect(() => {
    setActiveDropdown(null);
  }, [pathname]);

  const isActive = (href: string): boolean => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  // Render the static navigation config as-is. Items that need a custom
  // mega menu (Trekking, Peak Climbing, Mountain Biking, Other Trips) are
  // handled explicitly below.
  const items: NavItem[] = navigationConfig.main as NavItem[];

  // Preload mega menu card images so they appear instantly on hover instead
  // of making a fresh network request every time. Rendered as 1×1 hidden
  // images — the browser fetches and caches them, and the mega menu
  // components reuse the same cached URLs on hover.
  const preloadImages: string[] = [
    // About mega menu
    '/storage/media/images/about-img.webp',
    '/about/about-main.jpeg',
    '/faq/faq-banner.webp',
    '/useful-info/usefull-info-banner.webp',
  ];

  return (
    <>
      {/* Hidden preloader for static mega menu card images (About) */}
      <div aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden" style={{ position: 'absolute', clip: 'rect(0 0 0 0)' }}>
        {preloadImages.map((src) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src} src={src} alt="" width={1} height={1} loading="eager" decoding="async" />
        ))}
      </div>
      {/* Hidden preloader for dynamic mega menu card images (Trekking, Peak Climbing, etc.) */}
      <MegaMenuPreloader />
    <ul className="flex items-center gap-0 overflow-visible">
      {items.map((item) => {
        const hasDropdown =
          (Array.isArray(item.children) && item.children.length > 0) ||
          (Array.isArray(item.groups) && item.groups.length > 0) ||
          item.hasMegaMenu === true;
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
                'relative flex items-center gap-1 rounded-lg px-[9px] py-2 text-xs font-bold uppercase tracking-wider transition-colors after:absolute after:bottom-1 after:left-[9px] after:h-0.5 after:w-[calc(100%-18px)] after:origin-left after:scale-x-0 after:bg-[#d9991a] after:transition-transform after:duration-300 hover:text-[#d9991a] hover:after:scale-x-100',
                scrolled ? 'text-gray-900' : 'text-white',
              )}
              {...(hasDropdown ? { 'aria-expanded': isDropdownOpen, 'aria-haspopup': true } as Record<string, unknown> : {})}
            >
              {item.label}
              {hasDropdown && (
                <ChevronDown
                  className={cn(
                    'h-4 w-4 transition-transform duration-200',
                    isDropdownOpen && 'rotate-180',
                  )}
                  aria-hidden="true"
                />
              )}
            </Link>

            {hasDropdown && isDropdownOpen && item.label === 'About' && (
              <div
                onMouseEnter={() => handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                <AboutMegaMenu onNavigate={closeDropdown} />
              </div>
            )}

            {hasDropdown && isDropdownOpen && item.label === 'Trekking' && (
              <div
                onMouseEnter={() => handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                <TrekkingMegaMenu onNavigate={closeDropdown} />
              </div>
            )}

            {hasDropdown && isDropdownOpen && item.label === 'Peak Climbing' && (
              <div
                onMouseEnter={() => handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                <PeakClimbingMegaMenu onNavigate={closeDropdown} />
              </div>
            )}

            {hasDropdown && isDropdownOpen && item.label === 'Mountain Biking' && (
              <div
                onMouseEnter={() => handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                <MountainBikingMegaMenu onNavigate={closeDropdown} />
              </div>
            )}

            {hasDropdown && isDropdownOpen && item.label === 'Tibet' && (
              <div
                onMouseEnter={() => handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                <TibetMegaMenu onNavigate={closeDropdown} />
              </div>
            )}

            {/* {hasDropdown && isDropdownOpen && item.label === 'Other Trips' && (
              <div
                onMouseEnter={() => handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                <OtherTripsMegaMenu onNavigate={closeDropdown} />
              </div>
            )} */}

            {hasDropdown && isDropdownOpen && item.label !== 'About' && item.label !== 'Trekking' && item.label !== 'Peak Climbing' && item.label !== 'Mountain Biking' && item.label !== 'Tibet' && item.label !== 'Other Trips' && (
              <div
                className="absolute left-0 top-full z-50 mt-0 max-h-[70vh] w-56 overflow-y-auto rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg"
                onMouseEnter={() => handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
                role="menu"
              >
                {item.groups && item.groups.length > 0 ? (
                  item.groups.map((group, gi) => (
                    <div key={group.title ?? `group-${gi}`} className={cn(gi > 0 && 'mt-1 border-t border-gray-100 pt-1')}>
                      {group.title && (
                        <div className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                          {group.title}
                        </div>
                      )}
                      {group.links.map((child) => {
                        const isChildActive = isActive(child.href);
                        return (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={closeDropdown}
                            className={cn(
                              'block rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                              isChildActive
                                ? 'text-[#d9991a]'
                                : 'text-gray-700 hover:bg-gray-50 hover:text-[#d9991a]',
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
                  ))
                ) : item.children && item.children.length > 0 ? (
                  item.children.map((child) => {
                    const isChildActive = isActive(child.href);
                    return (
                      <Link
                        key={child.label}
                        href={child.href}
                        onClick={closeDropdown}
                        className={cn(
                          'block rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                          isChildActive
                            ? 'text-[#d9991a]'
                            : 'text-gray-700 hover:bg-gray-50 hover:text-[#d9991a]',
                        )}
                        role="menuitem"
                        {...(child.isExternal
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                      >
                        {child.label}
                      </Link>
                    );
                  })
                ) : null}
               </div>
             )}
            </li>
         );
       })}
     </ul>
    </>
   );
}
