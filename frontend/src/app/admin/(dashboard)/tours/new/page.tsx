/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin create Trekking page.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

import type { JSX } from 'react';
import { TourForm } from '@/components/admin/tour-form';

export default function AdminCreateTourPage(): JSX.Element {
  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold text-navy-900">Create Tour</h1>
      <TourForm />
    </div>
  );
}
