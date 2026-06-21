/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin FAQ list page with categories management.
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
import type { FAQ, FAQCategory } from '@/types/faq';

export default function AdminFAQPage(): JSX.Element {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [categories, setCategories] = useState<FAQCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'faqs' | 'categories'>('faqs');

  useEffect(() => {
    let cancelled = false;

    async function loadData(): Promise<void> {
      try {
        setLoading(true);
        const [faqsResponse, catsResponse] = await Promise.all([
          adminService.getFAQs({ search }),
          adminService.getFAQCategories(),
        ]);
        if (!cancelled) {
          setFaqs(faqsResponse.data?.data ?? []);
          setCategories(catsResponse.data);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load FAQs.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [search]);

  async function handleDeleteFAQ(id: string): Promise<void> {
    if (!confirm('Are you sure you want to delete this FAQ?')) return;
    try {
      await adminService.deleteFAQ(id);
      setFaqs((prev) => prev.filter((f) => f.id !== id));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to delete FAQ.');
    }
  }

  async function handleDeleteCategory(id: string): Promise<void> {
    if (!confirm('Are you sure you want to delete this category?')) return;
    try {
      await adminService.deleteFAQCategory(id);
      setCategories((prev) => prev.filter((c) => c.id !== id));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to delete category.');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-navy-900">FAQ Management</h1>
        <div className="flex gap-2">
          {activeTab === 'faqs' ? (
            <Button asChild>
              <Link href="/admin/faq/new">Add FAQ</Link>
            </Button>
          ) : (
            <Button asChild>
              <Link href="/admin/faq/categories">Manage Categories</Link>
            </Button>
          )}
        </div>
      </div>

      <div className="flex gap-2 border-b border-gray-200">
        <button
          type="button"
          onClick={() => setActiveTab('faqs')}
          className={`px-4 py-2 text-sm font-medium ${activeTab === 'faqs' ? 'border-b-2 border-navy-600 text-navy-700' : 'text-gray-500 hover:text-gray-700'}`}
        >
          FAQs
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('categories')}
          className={`px-4 py-2 text-sm font-medium ${activeTab === 'categories' ? 'border-b-2 border-navy-600 text-navy-700' : 'text-gray-500 hover:text-gray-700'}`}
        >
          Categories
        </button>
      </div>

      {activeTab === 'faqs' && (
        <>
          <div className="max-w-sm">
            <Input placeholder="Search FAQs..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>

          {loading ? (
            <div className="flex h-96 items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-navy-900" />
                <span className="text-sm font-medium text-gray-500">Loading...</span>
              </div>
            </div>
          ) : error ? (
            <ErrorState message={error} />
          ) : (
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Question</th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                    <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {faqs.map((faq) => (
                    <tr key={faq.id}>
                      <td className="px-6 py-4 text-sm font-medium text-navy-900 max-w-md truncate">{faq.question}</td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">{faq.category}</td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm">
                        <Badge variant={faq.isActive ? 'success' : 'secondary'}>{faq.isActive ? 'Active' : 'Inactive'}</Badge>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                        <Button size="sm" variant="ghost" asChild>
                          <Link href={`/admin/faq/${faq.id}/edit`}>Edit</Link>
                        </Button>
                        <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700" onClick={() => handleDeleteFAQ(faq.id)}>
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {activeTab === 'categories' && (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Slug</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {categories.map((cat) => (
                <tr key={cat.id}>
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-navy-900">{cat.name}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">{cat.slug}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">
                    <Badge variant={cat.isActive ? 'success' : 'secondary'}>{cat.isActive ? 'Active' : 'Inactive'}</Badge>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                    <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700" onClick={() => handleDeleteCategory(cat.id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
