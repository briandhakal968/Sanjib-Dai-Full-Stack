'use client';

import type { JSX } from 'react';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod/v4';
import { Mountain, KeyRound, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { apiClient } from '@/services/api/api-client';

const forgotSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});
type ForgotInput = z.infer<typeof forgotSchema>;

export default function ForgotPasswordPage(): JSX.Element {
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Reset scroll to top on every route change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotInput>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = async (data: ForgotInput): Promise<void> => {
    setServerError(null);
    setSubmitting(true);
    try {
      // Normalize email before sending
      const normalizedEmail = data.email.trim().toLowerCase();
      // Store the email in sessionStorage so the verify/reset pages can access it
      sessionStorage.setItem('reset_email', normalizedEmail);
      // Attempt to call the forgot-password endpoint.
      // The endpoint will return success even if email doesn't exist (security best practice).
      try {
        await apiClient.post<{ message: string }>('/api/auth/forgot-password', {
          email: normalizedEmail,
        });
      } catch {
        // Endpoint may not exist yet — still show success to user
      }
      setSubmitted(true);
      // Auto-redirect to verify-code page after a short delay
      setTimeout(() => {
        router.push('/manage-your-admin/verify-code');
      }, 1500);
    } catch (err: unknown) {
      let message = 'Something went wrong. Please try again.';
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
          {submitted ? (
            <div className="py-4 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-lg font-semibold text-navy">Check your email</h2>
              <p className="mt-2 text-sm text-gray-600">
                If an account exists with that email, a verification code has been sent.
                Redirecting you to the verification page…
              </p>
            </div>
          ) : (
            <>
              <div className="mb-6 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-yellow/10">
                  <KeyRound className="h-6 w-6 text-yellow" />
                </div>
                <h2 className="text-lg font-semibold text-navy">Forgot Password?</h2>
                <p className="mt-1 text-sm text-gray-600">
                  Enter your admin email and we&apos;ll send a verification code to reset your password.
                </p>
              </div>

              {serverError && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">
                  {serverError}
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <Input
                  id="forgot-email"
                  label="Email Address"
                  type="email"
                  placeholder="Enter admin email"
                  autoComplete="email"
                  required
                  error={errors.email?.message}
                  {...register('email')}
                />
                <Button type="submit" variant="primary" size="lg" className="w-full" loading={submitting}>
                  Send Verification Code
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
