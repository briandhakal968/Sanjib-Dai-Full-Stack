/**
 * Admin route guard
 * @module Components/Admin/AdminGuard
 * @description Redirects non-admin users away from the admin dashboard.
 */

'use client';

import { useEffect, type ReactNode, type JSX } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';
import { UserRole } from '@/types/auth';

interface AdminGuardProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export function AdminGuard({ children, fallback }: AdminGuardProps): JSX.Element {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);

  const isAdmin = user?.role === UserRole.ADMIN;

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || !isAdmin)) {
      router.replace('/manage-your-admin');
    }
  }, [isLoading, isAuthenticated, isAdmin, router]);

  if (isLoading || !isAuthenticated || !isAdmin) {
    return (
      <div className="flex h-screen items-center justify-center text-gray-500">
        {fallback ?? 'Checking admin access...'}
      </div>
    );
  }

  return <>{children}</>;
}
