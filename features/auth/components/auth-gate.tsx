'use client';

/**
 * The start screen's brain: loading, welcome, invite-only waiting, or a
 * redirect into the app for people who have access.
 */
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { LoadingScreen } from '@/features/auth/components/loading-screen';
import { WaitingScreen } from '@/features/auth/components/waiting-screen';
import { WelcomeScreen } from '@/features/auth/components/welcome-screen';
import { useAuthStatus, useCurrentUser } from '@/features/auth/hooks/use-session';

export function AuthGate() {
  const router = useRouter();
  const { isLoading, isAuthenticated } = useAuthStatus();
  const user = useCurrentUser();
  const isActive = user?.access === 'active';

  useEffect(() => {
    if (isActive) router.replace('/home');
  }, [isActive, router]);

  if (isLoading) return <LoadingScreen />;
  if (!isAuthenticated) return <WelcomeScreen />;
  if (user === undefined) return <LoadingScreen />;
  if (user === null) return <WelcomeScreen />;
  if (user.access === 'waiting') return <WaitingScreen email={user.email} />;
  return <LoadingScreen />; // active: the redirect above is in progress
}
