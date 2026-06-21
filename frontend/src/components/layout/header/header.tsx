'use client';

import {
  type ReactNode,
  useState,
  useEffect,
  useCallback,
} from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NavMenu } from './nav-menu';
import { MobileNav } from '@/components/layout/mobile-nav/mobile-nav';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { siteConfig } from '@/config/site';
import { Routes } from '@/constants/routes';
import { useAuthStore } from '@/store/auth-store';
import { cn } from '@/lib/cn';
import {
  Menu,
  LogOut,
} from 'lucide-react';

const socialLinks = [
  { label: 'Facebook', href: siteConfig.socialLinks.facebook },
  { label: 'Instagram', href: siteConfig.socialLinks.instagram },
  { label: 'Twitter', href: siteConfig.socialLinks.twitter },
  { label: 'Youtube', href: siteConfig.socialLinks.youtube },
];

function SocialIcon({ platform }: { platform: string }): ReactNode {
  if (platform === 'Facebook') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  if (platform === 'Twitter') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
      </svg>
    );
  }
  if (platform === 'Instagram') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  if (platform === 'Youtube') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
      </svg>
    );
  }
  return null;
}

export function Header(): ReactNode {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);
  const clearError = useAuthStore((state) => state.clearError);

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

  const handleLogout = useCallback(async (): Promise<void> => {
    try {
      await logout();
    } catch {
      clearError();
    }
  }, [logout, clearError]);

  const displayName = user ? `${user.firstName} ${user.lastName}` : '';
  const userInitials = user
    ? `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`
    : '';

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-30 bg-white transition-all duration-300',
          scrolled && 'shadow-md',
        )}
      >
        {/* Top bar */}
        <div
          className="hidden border-b border-[#031640] bg-[#031640] lg:block"
        >
          <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-1">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'flex h-7 w-7 items-center justify-center rounded transition-colors',
                    'text-[#FD4620] hover:text-white',
                  )}
                  aria-label={s.label}
                >
                  <SocialIcon platform={s.label} />
                </a>
              ))}
            </div>
            <div className="flex items-center gap-0">
              <a
                href={Routes.BLOG}
                className={cn(
                  'border-r px-3 text-[11px] font-medium uppercase tracking-wide transition-colors',
                  'border-white/20 text-white/80 hover:text-white',
                )}
              >
                Blog
              </a>
              <a
                href={Routes.FAQ}
                className={cn(
                  'border-r px-3 text-[11px] font-medium uppercase tracking-wide transition-colors',
                  'border-white/20 text-white/80 hover:text-white',
                )}
              >
                FAQs
              </a>
              <a
                href={Routes.ABOUT}
                className={cn(
                  'px-3 text-[11px] font-medium uppercase tracking-wide transition-colors',
                  'text-white/80 hover:text-white',
                )}
              >
                About Us
              </a>
            </div>
          </div>
        </div>

        {/* Main nav */}
        <div
          className={cn(
            'transition-all duration-300',
          )}
        >
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="mx-auto flex h-14 max-w-7xl items-center gap-6 lg:h-16">
              {/* Mobile menu button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="rounded-md p-2 text-gray-700 transition-colors hover:bg-gray-100 lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>

              {/* Logo */}
              <Link
                href={Routes.HOME}
                className="shrink-0 text-lg font-extrabold tracking-tight text-[#031640] transition-colors lg:text-xl"
              >
                {siteConfig.name}
              </Link>

              {/* Desktop navigation */}
              <nav className="hidden flex-1 items-center justify-end lg:flex">
                <NavMenu />
              </nav>

              {/* Right actions */}
              <div className="flex items-center gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  className={cn(
                    'hidden md:inline-flex text-xs font-bold uppercase tracking-wider',
                    'bg-[#FD4620] text-white hover:bg-[#ca3719]',
                  )}
                  asChild
                >
                  <Link href={Routes.CUSTOM_BOOKING}>Plan Your Trip</Link>
                </Button>

                {isAuthenticated && user && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        className="shrink-0 rounded-full transition-opacity hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                        aria-label="User menu"
                      >
                        <Avatar
                          src={user.avatar}
                          alt={displayName}
                          fallback={userInitials}
                          size="sm"
                        />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <DropdownMenuLabel>
                        <div className="flex flex-col">
                          <span className="font-medium text-gray-900">{displayName}</span>
                          <span className="text-xs font-normal text-gray-500">{user.email}</span>
                        </div>
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={handleLogout}
                        className="flex items-center gap-2 text-red-600 focus:text-red-700"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <MobileNav
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className="h-14 lg:h-16" />
    </>
  );
}
