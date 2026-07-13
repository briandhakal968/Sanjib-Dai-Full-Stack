/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin create Tibet tour page. Locks the category to "tibet"
 *              and surfaces a sub-category selector (Tibet Trip / Tibet
 *              Mountain Biking) inside the form.
 * --------------------------------------------------------------------------
 */

import type { JSX } from 'react';
import { TourForm } from '@/components/admin/tour-form';

export default function AdminCreateTibetPage(): JSX.Element {
  return (
    <div className="space-y-6">
      <TourForm defaultCategory="tibet" />
    </div>
  );
}
