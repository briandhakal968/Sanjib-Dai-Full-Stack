'use client';

import {
  type ReactNode,
  useState,
  useEffect,
} from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NavMenu } from './nav-menu';
import { MobileNav } from '@/components/layout/mobile-nav/mobile-nav';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/config/site';
import { Routes } from '@/constants/routes';
import { cn } from '@/lib/cn';
import { resolveMediaUrl } from '@/lib/utils';
import { Menu } from 'lucide-react';

export function Header(): ReactNode {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isBookingSuccess = pathname === '/booking/success';

  useEffect(() => {
    const handleScroll = (): void => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-30 transition-colors duration-300',
          (scrolled || isBookingSuccess) ? 'bg-white shadow-md' : 'bg-white/10 backdrop-blur-sm',
        )}
        style={{ willChange: 'transform' }}
      >
        {/* Main nav */}
        <div
          className={cn(
            'transition-[height] duration-300',
          )}
        >
          <div className="px-3 sm:px-6 lg:px-8">
            <div className={cn(
              'mx-auto flex h-16 max-w-7xl items-center gap-2 lg:gap-3 lg:h-[72px]',
            )}>
              {/* Logo */}
              <Link
                href={Routes.HOME}
                className="relative my-0 flex shrink-0 items-center rounded-xl shadow-sm transition-shadow hover:shadow-md"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={(scrolled || isBookingSuccess) ? resolveMediaUrl('/storage/media/images/yak-spirit-adventure-logo.png') : resolveMediaUrl('/storage/media/images/white-logo.png')}
                  alt={siteConfig.name}
                  className={cn(
                    'h-10 w-auto rounded-xl object-contain lg:h-12',
                  )}
                />
              </Link>

              {/* Desktop navigation */}
              <nav className="hidden flex-1 items-center justify-end overflow-visible lg:flex">
                <NavMenu scrolled={scrolled || isBookingSuccess} />
              </nav>

              {/* Mobile actions — Plan Your Trip + Hamburger */}
              <div className="ml-auto flex items-center gap-2 lg:hidden">
                <Link
                  href={Routes.CUSTOM_BOOKING}
                  className={cn(
                    'flex h-10 items-center justify-center rounded-md border-2 bg-transparent px-3 text-xs font-bold uppercase tracking-wider transition-colors',
                    (scrolled || isBookingSuccess)
                      ? 'border-black text-black'
                      : 'border-white text-white',
                  )}
                >
                  Plan Your Trip
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  className="flex h-10 w-10 items-center justify-center rounded-md bg-yellow text-white"
                  aria-label="Open navigation menu"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </div>

              {/* Right actions — hidden on mobile */}
              <div className="hidden items-center gap-2 lg:-ml-2 md:flex">
                <Button
                  variant="primary"
                  size="sm"
                  className={cn(
                    'text-xs font-bold uppercase tracking-wider',
                    'bg-yellow text-white hover:bg-yellow',
                  )}
                  asChild
                >
                  <Link href={Routes.CUSTOM_BOOKING}>Plan Your Trip</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <MobileNav
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
