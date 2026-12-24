'use client';

/**
 * Decides what to show: loading, the welcome screen, the invite-only waiting
 * screen, or the signed-in screen.
 */
import { SignedInPlaceholder } from '@/features/auth/components/signed-in-placeholder';
import { WaitingScreen } from '@/features/auth/components/waiting-screen';
import { WelcomeScreen } from '@/features/auth/components/welcome-screen';
import { useAuthStatus, useCurrentUser } from '@/features/auth/hooks/use-session';
import { authStrings } from '@/features/auth/strings';

function LoadingScreen() {
  return (
    <main role="status" className="p-6 text-body text-muted">
      {authStrings.signingIn}
    </main>
  );
}

export function AuthGate() {
  const { isLoading, isAuthenticated } = useAuthStatus();
  const user = useCurrentUser();

  if (isLoading) return <LoadingScreen />;
  if (!isAuthenticated) return <WelcomeScreen />;
  if (user === undefined) return <LoadingScreen />;
  if (user === null) return <WelcomeScreen />;

  return user.access === 'waiting' ? (
    <WaitingScreen email={user.email} />
  ) : (
    <SignedInPlaceholder name={user.name} />
  );
}
