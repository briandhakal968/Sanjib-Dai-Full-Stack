/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin create Mountain Biking tour page.
 * --------------------------------------------------------------------------
 */

import type { JSX } from 'react';
import { TourForm } from '@/components/admin/tour-form';

export default function AdminCreateMountainBikingPage(): JSX.Element {
  return (
    <div className="space-y-6">
      <TourForm defaultCategory="mountain-biking" />
    </div>
  );
}
