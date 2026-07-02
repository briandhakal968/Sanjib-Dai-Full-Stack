/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Modern admin dashboard overview with key metrics.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useEffect, useState, type JSX } from 'react';
import Link from 'next/link';
import { adminService, type AdminDashboardStats } from '@/services/endpoints/admin';
import { ErrorState } from '@/components/ui/error-state';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/auth-store';
import {
  Mountain,
  Pickaxe,
  Bike,
  FileText,
  Globe,
  Calendar,
  Users,
  Clock,
  TrendingUp,
  ArrowRight,
  Plus,
} from 'lucide-react';

interface StatCardProps {
  label: string;
  value: number;
  icon: React.ElementType;
  color: string;
  href: string;
}

function StatCard({ label, value, icon: Icon, color, href }: StatCardProps): JSX.Element {
  return (
    <Link
      href={href}
      className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
    >
      <div
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${color}15`, color }}
      >
        <Icon className="h-7 w-7" aria-hidden="true" />
      </div>
      <div className="flex-1">
        <p className="font-medium text-sm text-gray-900">{label}</p>
        <p className="text-2xl font-extrabold text-navy">{value}</p>
      </div>
      <ArrowRight className="h-5 w-5 text-text transition-colors group-hover:text-text" />
    </Link>
  );
}

function QuickActionCard({
  title,
  description,
  href,
  icon: Icon,
}: {
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
}): JSX.Element {
  return (
    <Link
      href={href}
      className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-yellow text-yellow">
        <Icon className="h-6 w-6" />
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-navy">{title}</h3>
        <p className="font-medium mt-0.5 text-sm text-gray-900">{description}</p>
      </div>
    </Link>
  );
}

function DashboardSkeleton(): JSX.Element {
  return (
    <div className="space-y-6">
      <div className="h-8 w-48 animate-pulse rounded-lg bg-gray-200" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-gray-200" />
        ))}
      </div>
    </div>
  );
}

export default function AdminDashboardPage(): JSX.Element {
  const [stats, setStats] = useState<AdminDashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    let cancelled = false;

    async function loadStats(): Promise<void> {
      try {
        const response = await adminService.getDashboardStats();
        if (!cancelled) {
          setStats(response.data ?? null);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load dashboard statistics.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadStats();

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (error || !stats) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-navy">Dashboard</h1>
        <ErrorState message={error ?? 'Unable to load dashboard.'} />
      </div>
    );
  }

  const statCards = [
    { label: 'Trekking Packages', value: stats.tours, icon: Mountain, color: '#031640', href: '/admin/trekking' },
    { label: 'Blog Posts', value: stats.blogPosts, icon: FileText, color: '#d9991a', href: '/admin/blog' },
    { label: 'CMS Pages', value: stats.pages, icon: Globe, color: '#2563eb', href: '/admin/pages' },
    { label: 'Bookings', value: stats.bookings, icon: Calendar, color: '#059669', href: '/admin/bookings' },
    { label: 'Admins', value: stats.users, icon: Users, color: '#7c3aed', href: '/admin/admins' },
    { label: 'Pending Bookings', value: stats.pendingBookings, icon: Clock, color: '#dc2626', href: '/admin/bookings' },
  ];

  const quickActions = [
    { title: 'Add Trekking Package', description: 'Create a new trekking itinerary.', href: '/admin/trekking/new', icon: Plus },
    { title: 'Add Blog Post', description: 'Publish a new article.', href: '/admin/blog/new', icon: Plus },
    { title: 'View Bookings', description: 'Check recent reservations.', href: '/admin/bookings', icon: Calendar },
    { title: 'Manage Team', description: 'Update team member profiles.', href: '/admin/team', icon: Users },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-[#031640] px-6 py-8 text-white">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/5" />
        <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/5" />
        <div className="relative">
          <div className="flex items-center gap-2 text-sm font-medium text-yellow">
            <TrendingUp className="h-4 w-4" />
            <span>Overview</span>
          </div>
          <h1 className="mt-1 text-3xl font-extrabold">
            Welcome back{user?.firstName ? `, ${user.firstName}` : ''}
          </h1>
          <p className="font-medium mt-1 max-w-lg text-white/70">
            Here is what is happening across your Yakspirit Adventures platform today.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div>
        <h2 className="mb-4 text-lg font-bold text-navy">Key Metrics</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {statCards.map((card) => (
            <StatCard key={card.label} {...card} />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="mb-4 text-lg font-bold text-navy">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action) => (
            <QuickActionCard key={action.title} {...action} />
          ))}
        </div>
      </div>

      {/* Activity Breakdown */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-text">
              <Mountain className="h-6 w-6" />
            </div>
            <div>
              <p className="font-medium text-sm text-gray-900">Trekking</p>
              <p className="text-xl font-extrabold text-navy">{stats.tours}</p>
            </div>
          </div>
          <div className="mt-4">
            <Button size="sm" variant="outline" className="w-full" asChild>
              <Link href="/admin/trekking">Manage Trekking</Link>
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow text-yellow">
              <Pickaxe className="h-6 w-6" />
            </div>
            <div>
              <p className="font-medium text-sm text-gray-900">Peak Climbing</p>
              <p className="text-xl font-extrabold text-navy">—</p>
            </div>
          </div>
          <div className="mt-4">
            <Button size="sm" variant="outline" className="w-full" asChild>
              <Link href="/admin/peak-climbing">Manage Peaks</Link>
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
              <Bike className="h-6 w-6" />
            </div>
            <div>
              <p className="font-medium text-sm text-gray-900">Mountain Biking</p>
              <p className="text-xl font-extrabold text-navy">—</p>
            </div>
          </div>
          <div className="mt-4">
            <Button size="sm" variant="outline" className="w-full" asChild>
              <Link href="/admin/mountain-biking">Manage Biking</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
