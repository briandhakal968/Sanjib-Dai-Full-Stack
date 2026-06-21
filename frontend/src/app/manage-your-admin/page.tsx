/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin login page for Yakspirit Adventures.
 *              Located at /manage-your-admin instead of /admin/login.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

import type { Metadata } from 'next';
import type { JSX } from 'react';
import { LoginForm } from '@/components/admin/login-form';

export const metadata: Metadata = {
  title: 'Admin Login | Yakspirit Adventures',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLoginPage(): JSX.Element {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-navy-900">Admin Login</h1>
          <p className="mt-1 text-sm text-gray-500">
            Sign in to manage Yakspirit Adventures.
          </p>
        </div>
        <LoginForm redirectTo="/admin" />
      </div>
    </div>
  );
}
