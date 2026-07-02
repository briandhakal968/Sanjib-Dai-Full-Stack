/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin team members list page.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useEffect, useState, type JSX } from 'react';
import Link from 'next/link';
import { adminService } from '@/services/endpoints/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ErrorState } from '@/components/ui/error-state';
import { Badge } from '@/components/ui/badge';
import { AdminPagination } from '@/components/ui/admin-pagination';
import { UserCircle, Plus } from 'lucide-react';
import type { TeamMember } from '@/types/team';

const PAGE_SIZE = 40;

export default function AdminTeamPage(): JSX.Element {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function loadMembers(): Promise<void> {
      try {
        setLoading(true);
        const response = await adminService.getTeamMembers({
          search,
          page,
          limit: PAGE_SIZE,
        });
        if (!cancelled) {
          const payload = response.data;
          setMembers(payload?.data ?? []);
          setTotalPages(payload?.meta?.totalPages ?? 1);
          setTotal(payload?.meta?.total ?? 0);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load team members.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadMembers();

    return () => {
      cancelled = true;
    };
  }, [search, page]);

  useEffect(() => {
    setPage(1);
  }, [search]);

  async function handleDelete(id: string): Promise<void> {
    if (!confirm('Are you sure you want to delete this team member?')) return;

    try {
      await adminService.deleteTeamMember(id);
      setMembers((prev) => prev.filter((m) => m.id !== id));
      setTotal((t) => Math.max(0, t - 1));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to delete team member.');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-text">
            <UserCircle className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-bold text-navy">Team Members</h1>
        </div>
        <Button asChild>
          <Link href="/admin/team/new">
            <Plus className="mr-1 h-4 w-4" />
            Add Member
          </Link>
        </Button>
      </div>

      <div className="max-w-sm">
        <Input
          placeholder="Search members..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="flex h-96 items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-text" />
            <span className="text-sm font-medium text-gray-900">Loading...</span>
          </div>
        </div>
      ) : error ? (
        <ErrorState message={error} />
      ) : members.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center shadow-sm">
          <p className="text-sm font-medium text-gray-900">No team members found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-900">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-900">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-900">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {members.map((member) => (
                  <tr key={member.id}>
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-navy">
                      <div className="flex items-center gap-3">
                        {member.image ? (
                          <img
                            src={member.image}
                            alt={member.name}
                            className="h-10 w-10 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-900">
                            {member.name.charAt(0)}
                          </div>
                        )}
                        {member.name}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">{member.role}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm">
                      <Badge variant={member.isActive ? 'success' : 'secondary'}>
                        {member.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                      <Button size="sm" variant="ghost" asChild>
                        <Link href={`/admin/team/${member.id}/edit`}>Edit</Link>
                      </Button>
                      <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700" onClick={() => handleDelete(member.id)}>
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <AdminPagination
            page={page}
            totalPages={totalPages}
            itemCount={members.length}
            total={total}
            itemLabel="members"
            loading={loading}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
