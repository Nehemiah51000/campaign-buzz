'use client';

/**
 * Shown to people who signed in but are not on the pilot list yet.
 * They see a clear message instead of a failed sign-in.
 */
import { useSignOut } from '@/features/auth/hooks/use-session';
import { authStrings } from '@/features/auth/strings';
import { Buzzy } from '@/components/ui/buzzy';

export function WaitingScreen({ email }: { email: string | null }) {
  const signOut = useSignOut();

  return (
    <main className="mx-auto flex min-h-dvh max-w-97.5 flex-col justify-between p-6">
      <section className="space-y-2">
        <Buzzy pose="peek" size={176} className="-ml-6 block" />
        <h1 className="text-title font-semibold">{authStrings.waitingTitle}</h1>
        <p className="text-body">{authStrings.waitingBody}</p>
        {email ? (
          <p className="text-caption text-muted">
            {authStrings.signedInAs} {email}
          </p>
        ) : null}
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
