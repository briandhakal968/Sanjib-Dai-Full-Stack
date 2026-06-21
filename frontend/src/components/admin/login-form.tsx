/**
 * Admin Login form with email/password authentication
 * @module Components/Admin/LoginForm
 * @description Admin-only login form with Zod validation, loading state,
 * and error display. No customer-facing auth.
 */

'use client';

import { useState, useCallback, type ReactNode } from 'react';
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

export interface LoginFormProps {
  /** @description Redirect path after successful login */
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

  const {
    register,
    handleSubmit,
    formState: { errors },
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
      try {
        await login({
          email: data.email,
          password: data.password,
          rememberMe: data.rememberMe,
        });
        onSuccess?.();
        router.push(redirectTo);
      } catch {
        setSubmitError(storeError ?? 'Invalid email or password. Please try again.');
      }
    },
    [login, clearError, storeError, redirectTo, onSuccess, router],
  );

  const displayError = submitError ?? storeError;

  return (
    <div className={cn('w-full', className)}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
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
          placeholder="you@example.com"
          autoComplete="email"
          required
          error={errors.email?.message}
          {...register('email')}
        />

        <div className="space-y-1">
          <Input
            id="login-password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            error={errors.password?.message}
            {...register('password')}
          />
        </div>

        <Checkbox
          id="login-remember"
          label="Remember me"
          {...register('rememberMe')}
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          loading={isLoading}
        >
          Sign In
        </Button>
      </form>
    </div>
  );
}
