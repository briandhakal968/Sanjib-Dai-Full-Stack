/**
 * Admin route guard
 * @module Components/Admin/AdminGuard
 * @description Client-side guard that redirects unauthenticated admins to the
 *              login page. Pairs with the backend's auth:sanctum middleware
 *              which is the actual source of truth — this guard only prevents
 *              the protected UI from rendering for logged-out users.
 */

'use client';

import { useEffect, useState, type ReactNode, type JSX } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';
import { Routes } from '@/constants/routes';

interface AdminGuardProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export function AdminGuard({ children, fallback }: AdminGuardProps): JSX.Element {
  const router = useRouter();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const token = useAuthStore((s) => s.token);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (!isAuthenticated || !token) {
      router.replace(Routes.ADMIN_LOGIN);
    }
  }, [mounted, isAuthenticated, token, router]);

  // Render nothing until we've checked the persisted auth state on the client
  // (avoids a flash of admin UI on first paint when there's no session).
  if (!mounted) {
    return <>{fallback ? <>{fallback}</> : null}</>;
  }
  if (!isAuthenticated || !token) {
    return <>{fallback ? <>{fallback}</> : null}</>;
  }
  return <>{children}</>;
}
