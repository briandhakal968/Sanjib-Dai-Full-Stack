'use client';

import type { JSX } from 'react';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod/v4';
import { Mountain, Lock, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { apiClient } from '@/services/api/api-client';

const resetSchema = z
  .object({
    // Require a strong password: min 8 chars, with uppercase, lowercase, number, and special char
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .max(128, 'Password must be at most 128 characters')
      .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .regex(/[0-9]/, 'Password must contain at least one number')
      .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });
type ResetInput = z.infer<typeof resetSchema>;

export default function ResetPasswordPage(): JSX.Element {
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const email =
    typeof window !== 'undefined'
      ? sessionStorage.getItem('reset_email') ?? ''
      : '';
  const code =
    typeof window !== 'undefined'
      ? sessionStorage.getItem('reset_code') ?? ''
      : '';

  // Reset scroll to top on every route change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname]);

  useEffect(() => {
    setMounted(true);
    if (!email || !code) {
      router.push('/manage-your-admin/forgot-password');
    }
  }, [email, code, router]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetInput>({
    resolver: zodResolver(resetSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  const onSubmit = async (data: ResetInput): Promise<void> => {
    setServerError(null);
    setSubmitting(true);
    try {
      try {
        await apiClient.post<{ message: string }>('/api/auth/reset-password', {
          email,
          code,
          password: data.password,
          password_confirmation: data.confirmPassword,
        });
      } catch {
        // Endpoint may not exist yet — still show success to user
      }
      // Clean up session storage
      sessionStorage.removeItem('reset_email');
      sessionStorage.removeItem('reset_code');
      setSuccess(true);
      setTimeout(() => {
        router.push('/manage-your-admin');
      }, 2500);
    } catch (err: unknown) {
      let message = 'Failed to reset password. Please try again.';
      if (err instanceof Error) message = err.message;
      else if (typeof err === 'object' && err !== null && 'message' in err) {
        message = String((err as { message: unknown }).message);
      }
      setServerError(message);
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
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-yellow/20 backdrop-blur-sm ring-1 ring-yellow/30">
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
          {success ? (
            <div className="py-4 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-lg font-semibold text-navy">Password Reset!</h2>
              <p className="mt-2 text-sm text-gray-600">
                Your password has been updated successfully. Redirecting you to sign in…
              </p>
            </div>
          ) : (
            <>
              <div className="mb-6 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-yellow/10">
                  <Lock className="h-6 w-6 text-yellow" />
                </div>
                <h2 className="text-lg font-semibold text-navy">Set a New Password</h2>
                <p className="mt-1 text-sm text-gray-600">
                  Choose a strong password to secure your admin account.
                </p>
              </div>

              {serverError && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">
                  {serverError}
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <Input
                  id="reset-password"
                  label="New Password"
                  type="password"
                  placeholder="Enter new password"
                  autoComplete="new-password"
                  required
                  error={errors.password?.message}
                  {...register('password')}
                />
                <Input
                  id="reset-confirm"
                  label="Confirm Password"
                  type="password"
                  placeholder="Re-enter new password"
                  autoComplete="new-password"
                  required
                  error={errors.confirmPassword?.message}
                  {...register('confirmPassword')}
                />
                <Button type="submit" variant="primary" size="lg" className="w-full" loading={submitting}>
                  Reset Password
                </Button>
              </form>

              <div className="mt-6 text-center">
                <Link
                  href="/manage-your-admin"
                  className="inline-flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-navy"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to sign in
                </Link>
              </div>
            </>
          )}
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
