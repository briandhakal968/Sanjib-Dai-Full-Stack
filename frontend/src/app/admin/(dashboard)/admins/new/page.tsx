/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin create admin page.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

import type { JSX } from 'react';
import { UserForm } from '@/components/admin/user-form';

export default function AdminCreateAdminPage(): JSX.Element {
  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold text-navy-900">Create Admin</h1>
      <UserForm />
    </div>
  );
}
