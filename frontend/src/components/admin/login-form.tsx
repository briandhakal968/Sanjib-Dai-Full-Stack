/**
 * Admin Login form with email/password authentication
 * @module Components/Admin/LoginForm
 * @description Admin-only login form with Zod validation, loading state,
 * error display, and rate-limit protection.
 */

'use client';

import { useState, useCallback, useEffect, type ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { cn } from '@/lib/cn';
import { Routes } from '@/constants/routes';
import { loginSchema, type LoginInput } from '@/lib/validators';
import { useAuthStore } from '@/store/auth-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { checkRateLimit, clearRateLimit, getRateLimitStatus } from '@/lib/security/rate-limit';
import { safeRedirectPath } from '@/lib/security/safe-redirect';

const RATE_LIMIT_KEY = 'admin-login';
const LOGIN_CONFIG = { maxAttempts: 5, windowSeconds: 60, cooldownSeconds: 30 };

export interface LoginFormProps {
  /** @description Redirect path after successful login (will be sanitized) */
  redirectTo?: string;
  /** @description Additional class names */
  className?: string;
  /** @description Callback on successful login */
  onSuccess?: () => void;
}

/**
 * Admin login form component with email/password fields and full validation.
 * Submits to auth store login action.
 */
export function LoginForm({
  redirectTo = Routes.ADMIN,
  className,
  onSuccess,
}: LoginFormProps): ReactNode {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const storeError = useAuthStore((state) => state.error);
  const isLoading = useAuthStore((state) => state.isLoading);
  const clearError = useAuthStore((state) => state.clearError);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [rateLimit, setRateLimit] = useState({ used: 0, remaining: 5, resetIn: 0 });

  // Compute a safe internal redirect path
  const safeRedirect = safeRedirectPath(redirectTo, Routes.ADMIN);

  // Poll rate-limit status periodically so the UI reflects remaining attempts
  useEffect(() => {
    const update = () => setRateLimit(getRateLimitStatus(RATE_LIMIT_KEY, LOGIN_CONFIG));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  const onSubmit = useCallback(
    async (data: LoginInput): Promise<void> => {
      setSubmitError(null);
      clearError();

      // Client-side rate limit (defense-in-depth; server has the authoritative limit)
      const limit = checkRateLimit(RATE_LIMIT_KEY, LOGIN_CONFIG);
      if (!limit.allowed) {
        setSubmitError(limit.message);
        return;
      }

      // Normalize email (trim + lowercase) before sending
      const normalizedEmail = data.email.trim().toLowerCase();

      try {
        await login({
          email: normalizedEmail,
          password: data.password,
          rememberMe: data.rememberMe,
        });
        // Successful login: clear rate limit and the email field
        clearRateLimit(RATE_LIMIT_KEY);
        setValue('email', '');
        onSuccess?.();
        router.push(safeRedirect);
      } catch (err) {
        // Read the error the store just set (state updated before throw)
        const actualError = useAuthStore.getState().error;
        setSubmitError(actualError || 'Invalid email or password. Please try again.');
        // Refresh rate-limit display
        setRateLimit(getRateLimitStatus(RATE_LIMIT_KEY, LOGIN_CONFIG));
        if (process.env.NODE_ENV === 'development') {
          // Suppress the dev log for routine credential failures — those are
          // a normal user-facing outcome, not a bug. Only log unexpected
          // errors (network failures, 5xx, etc.) for debugging.
          const isCredentialError =
            typeof actualError === 'string' &&
            /credentials|password|invalid|unauthor/i.test(actualError);
          if (!isCredentialError) {
            const message =
              err instanceof Error
                ? err.message
                : actualError ?? 'Unknown login error';
            console.error('[LoginForm]', message);
          }
        }
      }
    },
    [login, clearError, redirectTo, onSuccess, router, safeRedirect, setValue],
  );

  const displayError = submitError ?? storeError;

  return (
    <div className={cn('w-full', className)}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate autoComplete="off">
        {displayError && (
          <div
            className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            role="alert"
            aria-live="assertive"
          >
            {displayError}
          </div>
        )}

        <Input
          id="login-email"
          label="Email Address"
          type="email"
          placeholder="Enter admin email"
          autoComplete="username"
          required
          size="lg"
          error={errors.email?.message}
          disabled={rateLimit.resetIn > 0}
          {...register('email', {
            setValueAs: (v: string) => v?.trim().toLowerCase(),
          })}
        />

        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label
              htmlFor="login-password"
              className="mb-1.5 block text-sm font-semibold text-gray-800"
            >
              Password
            </label>
            <Link
              href="/manage-your-admin/forgot-password"
              className="text-xs font-medium text-yellow hover:text-yellow/80 hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <Input
            id="login-password"
            type="password"
            placeholder="Enter admin password"
            autoComplete="current-password"
            required
            size="lg"
            error={errors.password?.message}
            disabled={rateLimit.resetIn > 0}
            {...register('password')}
          />
        </div>

        {rateLimit.remaining <= 2 && rateLimit.resetIn === 0 && (
          <p className="text-xs font-medium text-amber-700" role="status">
            {rateLimit.remaining} attempt{rateLimit.remaining === 1 ? '' : 's'} remaining before temporary lockout.
          </p>
        )}

        <Checkbox id="login-remember" label="Remember me" {...register('rememberMe')} />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          loading={isLoading}
          disabled={rateLimit.resetIn > 0}
        >
          {rateLimit.resetIn > 0 ? `Try again in ${rateLimit.resetIn}s` : 'Sign In'}
        </Button>
      </form>
    </div>
  );
}
