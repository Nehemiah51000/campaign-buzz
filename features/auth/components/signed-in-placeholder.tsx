'use client';

/**
 * Temporary signed-in screen. It proves sign-in and the pilot list work end to
 * end, and is replaced by the real Home screen in a later step.
 */
import { useSignOut } from '@/features/auth/hooks/use-session';
import { authStrings } from '@/features/auth/strings';
import { Buzzy } from '@/components/ui/buzzy';

export function SignedInPlaceholder({ name }: { name: string | null }) {
  const signOut = useSignOut();

  return (
    <main className="mx-auto flex min-h-dvh max-w-97.5 flex-col justify-between p-6">
      <section className="space-y-2">
        <Buzzy pose="smile" size={144} />
        <h1 className="text-title font-semibold">
          {name ? `${authStrings.signedInTitle}, ${name}` : authStrings.signedInTitle}
        </h1>
        <p className="text-body text-muted">{authStrings.signedInBody}</p>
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
