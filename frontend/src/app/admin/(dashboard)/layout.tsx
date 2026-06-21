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

interface AdminDashboardLayoutProps {
  children: ReactNode;
}

export default function AdminDashboardLayout({ children }: AdminDashboardLayoutProps): JSX.Element {
  return (
    <AdminGuard>
      <div className="min-h-screen bg-[#ebebed]">
        <AdminSidebar />
        <main className="ml-64 min-h-screen overflow-y-auto p-6 lg:p-8">{children}</main>
      </div>
    </AdminGuard>
  );
}
