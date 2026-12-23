'use client';

/**
 * Decides what to show: a loading state while sign-in is checked, the signed-in
 * screen, or the welcome screen.
 */
import { SignedInPlaceholder } from '@/features/auth/components/signed-in-placeholder';
import { WelcomeScreen } from '@/features/auth/components/welcome-screen';
import { useAuthStatus } from '@/features/auth/hooks/use-session';
import { authStrings } from '@/features/auth/strings';

export function AuthGate() {
  const { isLoading, isAuthenticated } = useAuthStatus();

  if (isLoading) {
    return (
      <main role="status" className="p-6 text-body text-muted">
        {authStrings.signingIn}
      </main>
    );
  }
  return isAuthenticated ? <SignedInPlaceholder /> : <WelcomeScreen />;
}
