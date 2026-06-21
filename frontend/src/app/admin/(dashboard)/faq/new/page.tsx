/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin create FAQ page.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

import type { JSX } from 'react';
import { FAQForm } from '@/components/admin/faq-form';

export default function AdminCreateFAQPage(): JSX.Element {
  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold text-navy-900">Add FAQ</h1>
      <FAQForm />
    </div>
  );
}
