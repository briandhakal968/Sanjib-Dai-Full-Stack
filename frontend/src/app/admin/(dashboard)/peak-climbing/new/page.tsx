/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin create Peak Climbing tour page.
 * --------------------------------------------------------------------------
 */

import type { JSX } from 'react';
import { TourForm } from '@/components/admin/tour-form';

export default function AdminCreatePeakClimbingPage(): JSX.Element {
  return (
    <div className="space-y-6">
      <TourForm defaultCategory="peak-climbing" />
    </div>
  );
}
