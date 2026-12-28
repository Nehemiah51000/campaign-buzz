'use client';

/**
 * Decides what to show: loading, the welcome screen, the invite-only waiting
 * screen, or the signed-in screen.
 */
import { SignedInPlaceholder } from '@/features/auth/components/signed-in-placeholder';
import { WaitingScreen } from '@/features/auth/components/waiting-screen';
import { WelcomeScreen } from '@/features/auth/components/welcome-screen';
import { Buzzy } from '@/components/ui/buzzy';
import { useAuthStatus, useCurrentUser } from '@/features/auth/hooks/use-session';
import { authStrings } from '@/features/auth/strings';

function LoadingScreen() {
  return (
    <main
      role="status"
      className="flex min-h-dvh flex-col items-center justify-center gap-3 p-6 text-body text-muted"
    >
      <Buzzy pose="carry-honey" size={120} priority />
      <p>{authStrings.signingIn}</p>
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
