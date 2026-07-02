'use client';

import type { JSX } from 'react';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { LoginForm } from '@/components/admin/login-form';
import { Mountain, Shield } from 'lucide-react';

export default function AdminLoginPage(): JSX.Element {
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Reset scroll to top on every route change (this page is outside GlobalNavigation)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname]);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-navy px-4 py-12 sm:px-6 lg:px-8">
      {/* Subtle grid pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Centered single-column content */}
      <div
        className={`relative z-10 w-full max-w-md transition-all duration-700 ${
          mounted ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        {/* Logo & branding */}
        <div className="mb-8 text-center">
          <Link href="/" className="inline-block">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm ring-1 ring-white/20">
              <Mountain className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Yakspirit Adventures
            </h1>
            <p className="mt-1 text-sm font-medium text-white/70">
              Admin Dashboard
            </p>
          </Link>
        </div>

        {/* Form Card */}
        <div className="w-full rounded-2xl border border-white/10 bg-white p-8 shadow-2xl backdrop-blur-sm">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-navy/10">
              <Shield className="h-6 w-6 text-navy" />
            </div>
            <h2 className="text-lg font-semibold text-navy">Welcome Back</h2>
            <p className="mt-1 text-sm font-medium text-gray-600">
              Sign in to manage your dashboard.
            </p>
          </div>
          <LoginForm redirectTo="/admin" />
        </div>

        <p className="mt-6 text-center text-xs font-medium text-white/50">
          &copy; {new Date().getFullYear()} Yakspirit Adventures. All rights
          reserved.
        </p>
      </div>
    </div>
  );
}
