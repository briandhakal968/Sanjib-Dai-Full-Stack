/**
 * Admin sidebar navigation
 * @module Components/Admin/AdminSidebar
 * @description Dark navy fixed sidebar with navigation links and sub-menus.
 */

'use client';

import type { JSX } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { siteConfig } from '@/config/site';
import {
  LayoutDashboard,
  ImageIcon,
  FileText,
  Globe,
  Mountain,
  Pickaxe,
  Bike,
  Calendar,
  UserCircle,
  HelpCircle,
  ShieldCheck,
  LogOut,
  ChevronDown,
  ChevronRight,
  ListChecks,
  Plus,
  Tags,
  Map,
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
  { href: '/admin/bookings', label: 'Bookings', icon: Calendar },
  { href: '/admin/plan-your-trip', label: 'Plan Your Trip', icon: Map },
  { href: '/admin/team', label: 'Team', icon: UserCircle },
  { href: '/admin/faq', label: 'FAQ', icon: HelpCircle },
  { href: '/admin/admins', label: 'Admins', icon: ShieldCheck },
];

export function AdminSidebar(): JSX.Element {
  const pathname = usePathname();
  const logout = useAuthStore((state) => state.logout);
  const [expanded, setExpanded] = useState<Set<string>>(
    new Set(
      navItems
        .filter((item) => item.subItems && pathname.startsWith(item.href))
        .map((item) => item.href),
    ),
  );

  const toggle = (href: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(href)) {
        next.delete(href);
      } else {
        next.add(href);
      }
      return next;
    });
  };

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col bg-[#031640]">
      {/* Logo */}
      <div className="shrink-0 border-b border-white/10 px-6 py-5">
        <Link href="/admin/dashboard" className="text-xl font-bold text-white">
          {siteConfig.name}
        </Link>
        <p className="text-xs text-white/50">Admin Panel</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const hasSubItems = item.subItems && item.subItems.length > 0;
            const isExpanded = expanded.has(item.href);

            return (
              <li key={item.href}>
                <div
                  className={cn(
                    'flex items-center gap-3 rounded-lg text-sm font-medium transition-colors',
                    isActive && !hasSubItems
                      ? 'bg-white/10 text-[#FD4620]'
                      : 'text-white/70 hover:bg-white/5 hover:text-white',
                  )}
                >
                  <Link
                    href={item.href}
                    className="flex flex-1 items-center gap-3 px-3 py-2.5"
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="flex-1">{item.label}</span>
                  </Link>
                  {hasSubItems && (
                    <button
                      type="button"
                      onClick={() => toggle(item.href)}
                      className="px-3 py-2.5 text-white/60 hover:text-white"
                      aria-label={isExpanded ? 'Collapse' : 'Expand'}
                    >
                      {isExpanded ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                    </button>
                  )}
                </div>

                {/* Sub-menu items - always visible if expanded */}
                {hasSubItems && isExpanded && (
                  <ul className="ml-4 mt-1 space-y-0.5 border-l border-white/10 pl-3">
                    {item.subItems!.map((sub) => {
                      const SubIcon = sub.icon;
                      const isSubActive = pathname === sub.href;
                      return (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            className={cn(
                              'flex items-center gap-2.5 rounded-md px-3 py-2 text-xs font-medium transition-colors',
                              isSubActive
                                ? 'bg-white/10 text-[#FD4620]'
                                : 'text-white/60 hover:bg-white/5 hover:text-white',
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
          onClick={() => logout()}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
        >
          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
          Log out
        </button>
      </div>
    </aside>
  );
}
