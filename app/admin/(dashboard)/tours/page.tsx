/**
 * Redirect /admin/tours to /admin/trekking
 */

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminToursRedirect(): null {
  const router = useRouter();

  useEffect(() => {
    router.replace('/admin/trekking');
  }, [router]);

  return null;
}
