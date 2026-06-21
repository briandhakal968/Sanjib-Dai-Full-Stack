/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin edit team member page.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useEffect, useState, type JSX } from 'react';
import { useParams } from 'next/navigation';
import { adminService } from '@/services/endpoints/admin';
import { TeamMemberForm } from '@/components/admin/team-member-form';
import { ErrorState } from '@/components/ui/error-state';
import type { TeamMember } from '@/types/team';

export default function AdminEditTeamMemberPage(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const [member, setMember] = useState<TeamMember | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadMember(): Promise<void> {
      try {
        const response = await adminService.getTeamMember(id);
        if (!cancelled) {
          setMember(response.data);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load team member.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadMember();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl space-y-6">
        <h1 className="text-2xl font-bold text-navy-900">Edit Team Member</h1>
        <div className="flex h-96 items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-navy-900" />
            <span className="text-sm font-medium text-gray-500">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error || !member) {
    return <ErrorState message={error ?? 'Team member not found.'} />;
  }

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold text-navy-900">Edit Team Member</h1>
      <TeamMemberForm member={member} />
    </div>
  );
}
