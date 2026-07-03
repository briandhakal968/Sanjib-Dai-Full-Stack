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
    <div className="space-y-6">
      <TourForm defaultCategory="trekking" />
    </div>
  );
}
