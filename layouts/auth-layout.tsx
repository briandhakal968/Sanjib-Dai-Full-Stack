/**
 * Layout for authentication pages
 * @module Layouts/AuthLayout
 * @description Centered card layout with logo, title, subtitle, and background gradient.
 */

'use client';

import { type ReactNode } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { siteConfig } from '@/config/site';

interface AuthLayoutProps {
  /** Form or content rendered inside the card */
  children: ReactNode;
  /** Card heading (e.g., "Sign In") */
  title: string;
  /** Subtitle below the heading */
  subtitle?: string;
  /**
   * The current auth page type for contextual adjustments.
   * @default 'login'
   */
  type?: 'login' | 'register' | 'forgot-password' | 'reset-password' | 'verify-email';
}

/**
 * Centered card layout for authentication pages with background gradient,
 * Yakspirit Adventures logo, title, and subtitle.
 *
 * @example
 * ```tsx
 * <AuthLayout title="Welcome Back" subtitle="Sign in to your account">
 *   <LoginForm />
 * </AuthLayout>
 * ```
 */
export function AuthLayout({
  children,
  title,
  subtitle,
  type = 'login',
}: AuthLayoutProps): ReactNode {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="inline-block text-2xl font-bold tracking-tight text-gray-900"
          >
            {siteConfig.name}
          </Link>
          <p className="font-medium mt-1 text-sm text-gray-500">{siteConfig.tagline}</p>
        </div>

        {/* Auth Card */}
        <Card variant="elevated" padding="lg" className="w-full">
          <CardContent>
            <div className="mb-6 text-center">
              <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
              {subtitle && (
                <p className="font-medium mt-1 text-sm text-gray-500">{subtitle}</p>
              )}
            </div>

            {children}
          </CardContent>
        </Card>

        {/* Footer text */}
        <p className="font-medium mt-6 text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
          reserved.
        </p>
      </div>
    </div>
  );
}
