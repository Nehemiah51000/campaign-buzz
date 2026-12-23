'use client';

/**
 * Temporary signed-in screen. It proves sign-in works end to end and is
 * replaced by the real Home screen in a later step.
 */
import { useCurrentUser, useSignOut } from '@/features/auth/hooks/use-session';
import { authStrings } from '@/features/auth/strings';

export function SignedInPlaceholder() {
  const user = useCurrentUser();
  const signOut = useSignOut();

  return (
    <main className="mx-auto flex min-h-dvh max-w-[390px] flex-col justify-between p-6">
      <section className="space-y-2">
        <h1 className="text-title font-semibold">{authStrings.signedInTitle}</h1>
        <p className="text-body text-muted">
          {user === undefined ? authStrings.loading : authStrings.signedInBody}
        </p>
      </section>
      <button
        type="button"
        onClick={() => void signOut()}
        className="min-h-touch w-full rounded-button border border-line bg-card font-semibold"
      >
        {authStrings.signOut}
      </button>
    </main>
  );
}
