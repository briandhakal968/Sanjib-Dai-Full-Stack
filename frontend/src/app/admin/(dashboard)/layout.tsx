'use client';

/**
 * --------------------------------------------------------------------------
 * File Name: layout.tsx
 * Description: Admin dashboard layout with sidebar and admin guard.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

import type { ReactNode, JSX } from 'react';
import { AdminSidebar } from '@/components/admin/admin-sidebar';
import { AdminGuard } from '@/components/admin/admin-guard';
import { useIdleSession } from '@/hooks/use-idle-session';

interface AdminDashboardLayoutProps {
  children: ReactNode;
}

function AdminShell({ children }: { children: ReactNode }): JSX.Element {
  useIdleSession();
  return (
    <div className="min-h-screen bg-[#f0f0f0]">
      <AdminSidebar />
      <main className="ml-72 min-h-screen overflow-y-auto bg-[#f0f0f0] p-6 lg:p-8">{children}</main>
    </div>
  );
}

export default function AdminDashboardLayout({ children }: AdminDashboardLayoutProps): JSX.Element {
  return (
    <AdminGuard>
      <AdminShell>{children}</AdminShell>
    </AdminGuard>
  );
}
