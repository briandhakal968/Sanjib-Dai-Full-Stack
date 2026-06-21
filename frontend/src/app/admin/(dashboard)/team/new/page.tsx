/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin create team member page.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

import type { JSX } from 'react';
import { TeamMemberForm } from '@/components/admin/team-member-form';

export default function AdminCreateTeamMemberPage(): JSX.Element {
  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold text-navy-900">Add Team Member</h1>
      <TeamMemberForm />
    </div>
  );
}
