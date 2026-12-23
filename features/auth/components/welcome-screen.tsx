'use client';

/**
 * The signed-out screen, from the Figma "Welcome" screen. The bee mascot is
 * added when Louis's Buzzy poses exist.
 */
import { ErrorBanner } from '@/components/ui/error-banner';
import { useGoogleSignIn } from '@/features/auth/hooks/use-google-sign-in';
import { authStrings } from '@/features/auth/strings';

export function WelcomeScreen() {
  const { start, isStarting, error } = useGoogleSignIn();

  return (
    <main className="flex min-h-dvh flex-col justify-between bg-ink p-6 text-white">
      <p className="text-caption font-semibold tracking-widest text-gold">CAMPAIGN BUZZ</p>

      <section className="space-y-3">
        <h1 className="text-title font-semibold">{authStrings.welcomeTitle}</h1>
        <p className="text-body">{authStrings.welcomeBody}</p>
      </section>

      <section className="space-y-3">
        {error ? <ErrorBanner error={error} onRetry={() => void start()} /> : null}
        <button
          type="button"
          onClick={() => void start()}
          disabled={isStarting}
          className="min-h-touch w-full rounded-button bg-ivory font-semibold text-ink disabled:opacity-60"
        >
          {isStarting ? authStrings.opening : authStrings.continueWithGoogle}
        </button>
      </section>
    </main>
  );
}
