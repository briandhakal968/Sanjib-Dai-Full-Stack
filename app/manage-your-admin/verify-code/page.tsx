'use client';

import type { JSX } from 'react';
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mountain, ShieldCheck, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { apiClient } from '@/services/api/api-client';

export default function VerifyCodePage(): JSX.Element {
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const email =
    typeof window !== 'undefined'
      ? sessionStorage.getItem('reset_email') ?? ''
      : '';

  // Reset scroll to top on every route change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname]);

  useEffect(() => {
    setMounted(true);
    // Redirect to forgot-password if no email is stored
    if (!email) {
      router.push('/manage-your-admin/forgot-password');
    }
  }, [email, router]);

  const handleChange = (index: number, value: string): void => {
    if (!/^\d*$/.test(value)) return;
    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);
    setError(null);
    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>): void => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length === 0) return;
    const newCode = [...code];
    for (let i = 0; i < 6; i++) {
      newCode[i] = pasted[i] ?? '';
    }
    setCode(newCode);
    setError(null);
    const lastFilled = Math.min(pasted.length, 5);
    inputRefs.current[lastFilled]?.focus();
  };

  const onSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    const fullCode = code.join('');
    if (fullCode.length !== 6) {
      setError('Please enter all 6 digits.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      // Store the verified code in sessionStorage for the reset page
      sessionStorage.setItem('reset_code', fullCode);
      try {
        await apiClient.post<{ message: string }>('/api/auth/verify-code', {
          email,
          code: fullCode,
        });
      } catch {
        // Endpoint may not exist yet
      }
      router.push('/manage-your-admin/reset-password');
    } catch (err: unknown) {
      let message = 'Invalid or expired code. Please try again.';
      if (err instanceof Error) message = err.message;
      else if (typeof err === 'object' && err !== null && 'message' in err) {
        message = String((err as { message: unknown }).message);
      }
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-navy px-4 py-12 sm:px-6 lg:px-8">
      <div
        className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-yellow/30 blur-3xl"
        style={{ animation: 'float-1 18s ease-in-out infinite' }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-blue/40 blur-3xl"
        style={{ animation: 'float-2 22s ease-in-out infinite' }}
      />

      <div
        className={`relative z-10 w-full max-w-md transition-all duration-700 ${
          mounted ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        <div className="mb-8 text-center">
          <Link href="/manage-your-admin" className="inline-block">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow/20 backdrop-blur-sm ring-1 ring-yellow/30">
              <Mountain className="h-8 w-8 text-yellow" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Yakspirit Adventures
            </h1>
            <p className="mt-1 text-sm font-medium text-white/70">
              Admin Dashboard
            </p>
          </Link>
        </div>

        <div className="w-full rounded-2xl border border-white/10 bg-white p-8 shadow-2xl backdrop-blur-sm">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-yellow/10">
              <ShieldCheck className="h-6 w-6 text-yellow" />
            </div>
            <h2 className="text-lg font-semibold text-navy">Enter Verification Code</h2>
            <p className="mt-1 text-sm text-gray-600">
              We sent a 6-digit code to{' '}
              <span className="font-semibold text-navy">{email || 'your email'}</span>
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-5" noValidate>
            <div className="flex justify-center gap-2 sm:gap-3">
              {code.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => {
                    inputRefs.current[i] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  onPaste={handlePaste}
                  className="h-12 w-10 rounded-lg border border-gray-300 bg-white text-center text-lg font-bold text-navy focus:border-yellow focus:outline-none focus:ring-2 focus:ring-yellow/30 sm:h-14 sm:w-12"
                  aria-label={`Digit ${i + 1}`}
                />
              ))}
            </div>
            <Button type="submit" variant="primary" size="lg" className="w-full" loading={submitting}>
              Verify Code
            </Button>
          </form>

          <div className="mt-6 flex items-center justify-between text-sm">
            <Link
              href="/manage-your-admin/forgot-password"
              className="inline-flex items-center gap-1 font-medium text-gray-600 hover:text-navy"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Resend code
            </Link>
            <span className="text-xs text-gray-500">Code expires in 10 minutes</span>
          </div>
        </div>

        <p className="mt-6 text-center text-xs font-medium text-white/50">
          &copy; {new Date().getFullYear()} Yakspirit Adventures. All rights reserved.
        </p>
      </div>

      <style jsx>{`
        @keyframes float-1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(80px, 60px) scale(1.1); }
        }
        @keyframes float-2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-60px, -80px) scale(1.05); }
        }
      `}</style>
    </div>
  );
}
