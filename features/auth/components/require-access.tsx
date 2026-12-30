'use client';

/**
 * Wraps the signed-in part of the app. Anyone who is not signed in, or not on
 * the pilot list yet, is sent back to the start screen. This is a convenience
 * for the screens; the real protection is in the backend (convex/lib/access.ts).
 */
import { useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import { LoadingScreen } from '@/features/auth/components/loading-screen';
import { useAuthStatus, useCurrentUser } from '@/features/auth/hooks/use-session';

export function RequireAccess({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { isLoading, isAuthenticated } = useAuthStatus();
  const user = useCurrentUser();

  const allowed = isAuthenticated && user?.access === 'active';
  const mustLeave =
    !isLoading && (!isAuthenticated || (user !== undefined && user?.access !== 'active'));

  useEffect(() => {
    if (mustLeave) router.replace('/');
  }, [mustLeave, router]);

  if (!allowed) return <LoadingScreen />;
  return <>{children}</>;
}
