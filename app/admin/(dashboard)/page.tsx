/**
 * Redirect /admin to /admin/dashboard
 */

import { redirect } from 'next/navigation';

export default function AdminRootRedirect(): never {
  redirect('/admin/dashboard');
}
