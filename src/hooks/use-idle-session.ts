/**
 * Idle session watcher
 * @module Hooks/UseIdleSession
 * @description Tracks user activity and automatically logs out the admin
 *              after a period of inactivity. Mounted once at the top of
 *              the admin layout.
 */

'use client';

import { useEffect, useRef } from 'react';
import { IDLE_TIMEOUT_MS, useAuthStore } from '@/store/auth-store';

const ACTIVITY_EVENTS: (keyof WindowEventMap)[] = [
  'mousemove',
  'mousedown',
  'keydown',
  'scroll',
  'touchstart',
  'click',
];

const CHECK_INTERVAL_MS = 30 * 1000; // 30s

export function useIdleSession(): void {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const recordActivity = useAuthStore((s) => s.recordActivity);
  const lastActivityAt = useAuthStore((s) => s.lastActivityAt);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // On mount, validate the persisted session: if the stored last activity is
  // older than the idle timeout (e.g. the user closed the tab), clear it.
  useEffect(() => {
    if (!isAuthenticated) return;
    const idleFor = Date.now() - lastActivityAt;
    if (lastActivityAt > 0 && idleFor > IDLE_TIMEOUT_MS) {
      useAuthStore.setState({
        user: null,
        token: null,
        isAuthenticated: false,
        lastActivityAt: 0,
        isLoading: false,
        error: 'Your session has expired. Please sign in again.',
      });
    } else {
      // Session is still fresh — refresh the activity timestamp to "now".
      useAuthStore.setState({ lastActivityAt: Date.now() });
    }
    // Only run once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Listen for user activity and bump the lastActivityAt timestamp.
  useEffect(() => {
    if (!isAuthenticated) return;
    const handler = (): void => {
      recordActivity();
    };
    for (const event of ACTIVITY_EVENTS) {
      window.addEventListener(event, handler, { passive: true });
    }
    return () => {
      for (const event of ACTIVITY_EVENTS) {
        window.removeEventListener(event, handler);
      }
    };
  }, [isAuthenticated, recordActivity]);

  // Periodically check whether the session has been idle for too long.
  // If so, clear the auth state so the AdminGuard kicks the user back to login.
  useEffect(() => {
    if (!isAuthenticated) return;
    const tick = (): void => {
      const idleFor = Date.now() - lastActivityAt;
      if (idleFor > IDLE_TIMEOUT_MS) {
        useAuthStore.setState({
          user: null,
          token: null,
          isAuthenticated: false,
          lastActivityAt: 0,
          isLoading: false,
          error: 'Your session has expired. Please sign in again.',
        });
      }
    };
    intervalRef.current = setInterval(tick, CHECK_INTERVAL_MS);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isAuthenticated, lastActivityAt]);
}
