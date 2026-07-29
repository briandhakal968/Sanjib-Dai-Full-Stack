'use client';

import { useState, type JSX } from 'react';
import { cn } from '@/lib/cn';
import { Mail, Calendar, Map, Plane } from 'lucide-react';

type Tab = 'contact' | 'bookings' | 'plan-your-trip' | 'fixed-departure';

const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: 'bookings', label: 'Bookings', icon: Calendar },
  { id: 'fixed-departure', label: 'Fix Departure', icon: Plane },
  { id: 'plan-your-trip', label: 'Plan Your Trip', icon: Map },
  { id: 'contact', label: 'Contact Form', icon: Mail },
];

export default function InquiryAndSubmissionPage(): JSX.Element {
  const [activeTab, setActiveTab] = useState<Tab>('bookings');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Inquiry & Submission</h1>
        <p className="font-medium mt-1 text-sm text-gray-900">
          View and manage all client submissions in one place.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-lg border border-gray-200 bg-white p-1 shadow-sm">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors',
                activeTab === tab.id
                  ? 'bg-yellow text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-navy',
              )}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === 'contact' && <ContactTab />}
      {activeTab === 'bookings' && <BookingsTab />}
      {activeTab === 'plan-your-trip' && <PlanYourTripTab />}
      {activeTab === 'fixed-departure' && <FixedDepartureTab />}
    </div>
  );
}

/* ────────────────────────────────────────────
   Lazy-loaded tab content (dynamic imports)
   ──────────────────────────────────────────── */

import dynamic from 'next/dynamic';

const ContactTab = dynamic(
  () => import('@/components/admin/tabs/contact-tab').then((m) => m.default),
  { loading: () => <TabLoader label="Loading contact submissions..." /> },
);

const BookingsTab = dynamic(
  () => import('@/components/admin/tabs/bookings-tab').then((m) => m.default),
  { loading: () => <TabLoader label="Loading bookings..." /> },
);

const PlanYourTripTab = dynamic(
  () => import('@/components/admin/tabs/plan-your-trip-tab').then((m) => m.default),
  { loading: () => <TabLoader label="Loading plan your trip inquiries..." /> },
);

const FixedDepartureTab = dynamic(
  () => import('@/components/admin/tabs/fixed-departure-tab').then((m) => m.default),
  { loading: () => <TabLoader label="Loading fixed departure bookings..." /> },
);

function TabLoader({ label }: { label: string }): JSX.Element {
  return (
    <div className="flex h-96 items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-text" />
        <span className="text-sm font-medium text-gray-900">{label}</span>
      </div>
    </div>
  );
}
