/**
 * Admin sidebar navigation
 * @module Components/Admin/AdminSidebar
 * @description Dark navy fixed sidebar with navigation links and sub-menus.
 *              Sub-menus open on clicking anywhere on the parent item (not just
 *              the chevron). Text uses high-contrast white for visibility.
 */

'use client';

import type { JSX } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/cn';
import { siteConfig } from '@/config/site';
import { Routes } from '@/constants/routes';
import {
  LayoutDashboard,
  ImageIcon,
  FileText,
  Globe,
  Mountain,
  Pickaxe,
  Bike,
  Calendar,
  HelpCircle,
  ShieldCheck,
  LogOut,
  ChevronDown,
  ChevronRight,
  ListChecks,
  Plus,
  Tags,
  Map,
  Mail,
  PersonStanding,
  Zap,
  Helicopter,
  MountainSnow,
} from 'lucide-react';
import { useAuthStore } from '@/store/auth-store';
import { useState } from 'react';

interface SubNavItem {
  href: string;
  label: string;
  icon: React.ElementType;
}

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
  subItems?: SubNavItem[];
}

const navItems: NavItem[] = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/media', label: 'Media Library', icon: ImageIcon },
  {
    href: '/admin/blog',
    label: 'Blog',
    icon: FileText,
    subItems: [
      { href: '/admin/blog', label: 'All Posts', icon: ListChecks },
      { href: '/admin/blog/new', label: 'Add New Post', icon: Plus },
      { href: '/admin/blog/categories', label: 'Categories', icon: Tags },
    ],
  },
  {
    href: '/admin/pages',
    label: 'Pages',
    icon: Globe,
    subItems: [
      { href: '/admin/pages', label: 'All Pages', icon: ListChecks },
      { href: '/admin/pages/new', label: 'Add New Page', icon: Plus },
    ],
  },
  {
    href: '/admin/trekking',
    label: 'Trekking',
    icon: Mountain,
    subItems: [
      { href: '/admin/trekking', label: 'All Packages', icon: ListChecks },
      { href: '/admin/tours/new', label: 'Add New Package', icon: Plus },
    ],
  },
  {
    href: '/admin/peak-climbing',
    label: 'Peak Climbing',
    icon: Pickaxe,
    subItems: [
      { href: '/admin/peak-climbing', label: 'All Packages', icon: ListChecks },
      { href: '/admin/tours/new', label: 'Add New Package', icon: Plus },
    ],
  },
  {
    href: '/admin/mountain-biking',
    label: 'Mountain Biking',
    icon: Bike,
    subItems: [
      { href: '/admin/mountain-biking', label: 'All Packages', icon: ListChecks },
      { href: '/admin/tours/new', label: 'Add New Package', icon: Plus },
    ],
  },
  {
    href: '/admin/wellness-journey',
    label: 'Wellness Journey',
    icon: PersonStanding,
    subItems: [
      { href: '/admin/wellness-journey', label: 'All Packages', icon: ListChecks },
      { href: '/admin/tours/new', label: 'Add New Package', icon: Plus },
    ],
  },
  {
    href: '/admin/fast-packing-trips',
    label: 'Fast Packing Trips',
    icon: Zap,
    subItems: [
      { href: '/admin/fast-packing-trips', label: 'All Packages', icon: ListChecks },
      { href: '/admin/tours/new', label: 'Add New Package', icon: Plus },
    ],
  },
  {
    href: '/admin/heli-tours',
    label: 'Heli Tours',
    icon: Helicopter,
    subItems: [
      { href: '/admin/heli-tours', label: 'All Packages', icon: ListChecks },
      { href: '/admin/tours/new', label: 'Add New Package', icon: Plus },
    ],
  },
  {
    href: '/admin/tibet',
    label: 'Tibet Trip',
    icon: MountainSnow,
    subItems: [
      { href: '/admin/tibet', label: 'All Packages', icon: ListChecks },
      { href: '/admin/tibet/new', label: 'Add New Package', icon: Plus },
    ],
  },
  { href: '/admin/bookings', label: 'Bookings', icon: Calendar },
  { href: '/admin/plan-your-trip', label: 'Plan Your Trip', icon: Map },
  { href: '/admin/contact', label: 'Contact Form', icon: Mail },
  { href: '/admin/faq', label: 'FAQ', icon: HelpCircle },
  { href: '/admin/admins', label: 'Admins', icon: ShieldCheck },
];

export function AdminSidebar(): JSX.Element {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);
  const [expanded, setExpanded] = useState<Set<string>>(
    new Set(
      navItems
        .filter((item) => item.subItems && pathname.startsWith(item.href))
        .map((item) => item.href),
    ),
  );

  const toggle = (href: string, hasSubItems: boolean, itemHref: string) => {
    if (!hasSubItems) {
      return;
    }
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(itemHref)) {
        next.delete(itemHref);
      } else {
        next.add(itemHref);
      }
      // unused param to satisfy lint
      void href;
      return next;
    });
  };

  const handleLogout = async (): Promise<void> => {
    try {
      await logout();
    } catch {
      // Logout errors are non-fatal — we still clear local state and redirect below.
    } finally {
      router.replace(Routes.ADMIN_LOGIN);
    }
  };

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-72 flex-col overflow-hidden bg-[#031640]">
      {/* Logo */}
      <div className="shrink-0 border-b border-white/10 px-6 py-5">
        <Link href="/admin/dashboard" className="text-lg font-bold text-white">
          {siteConfig.name}
        </Link>
        <p className="font-medium text-xs text-white/70">Admin Panel</p>
      </div>

      {/* Navigation - scrolls only if absolutely necessary, no visible scrollbar */}
      <nav
        className="flex-1 overflow-y-auto px-3 py-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        aria-label="Admin navigation"
      >
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const hasSubItems = !!item.subItems && item.subItems.length > 0;
            const isExpanded = expanded.has(item.href);
            // Highlight parent if any of its sub-items is the active page
            const isSubActive = hasSubItems && item.subItems!.some((sub) => pathname === sub.href);

            return (
              <li key={item.href}>
                {hasSubItems ? (
                  // Items with sub-items: clicking anywhere on the row toggles
                  // the submenu. Navigation to the parent page happens via
                  // the sub-items below.
                  <button
                    type="button"
                    onClick={() => toggle(item.href, hasSubItems, item.href)}
                    aria-expanded={isExpanded}
                    className={cn(
                      'group flex w-full items-center gap-3 rounded-lg text-sm font-semibold transition-colors',
                      (isActive || isSubActive)
                        ? 'bg-[#d9991a]/15 text-[#d9991a]'
                        : 'text-white hover:bg-white/10 hover:text-white',
                    )}
                  >
                    <Icon
                      className={cn(
                        'ml-3 h-4 w-4 shrink-0',
                        (isActive || isSubActive) ? 'text-[#d9991a]' : 'text-white'
                      )}
                      aria-hidden="true"
                    />
                    <span className="flex-1 px-3 py-2.5 text-left text-white">{item.label}</span>
                    <span
                      className={cn(
                        'flex shrink-0 items-center justify-center px-3 py-2.5 transition-transform duration-200',
                        'text-white',
                        isExpanded && 'rotate-90',
                      )}
                      aria-hidden="true"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                ) : (
                  // Items without sub-items: the whole row is a navigation link.
                  <Link
                    href={item.href}
                    className={cn(
                      'group flex w-full items-center gap-3 rounded-lg text-sm font-semibold transition-colors',
                      isActive
                        ? 'bg-[#d9991a]/15 text-[#d9991a]'
                        : 'text-white hover:bg-white/10 hover:text-white',
                    )}
                  >
                    <Icon
                      className={cn(
                        'ml-3 h-4 w-4 shrink-0',
                        isActive ? 'text-[#d9991a]' : 'text-white'
                      )}
                      aria-hidden="true"
                    />
                    <span className="flex-1 px-3 py-2.5 text-left text-white">{item.label}</span>
                  </Link>
                )}

                {/* Sub-menu items */}
                {hasSubItems && isExpanded && (
                  <ul className="ml-4 mt-1 space-y-0.5 border-l-2 border-[#d9991a]/30 pl-3">
                    {item.subItems!.map((sub) => {
                      const SubIcon = sub.icon;
                      const isSubActiveCurrent = pathname === sub.href;
                      return (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            className={cn(
                              'flex items-center gap-2.5 rounded-md px-3 py-2 text-xs font-semibold transition-colors',
                              isSubActiveCurrent
                                ? 'bg-[#d9991a] text-white'
                                : 'text-white/80 hover:bg-white/10 hover:text-white',
                            )}
                          >
                            <SubIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            {sub.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="shrink-0 border-t border-white/10 p-3">
        <button
          type="button"
          onClick={() => {
            void handleLogout();
          }}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d9991a]/20 hover:text-white"
        >
          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
          Log out
        </button>
      </div>
    </aside>
  );
}
