'use client';

/**
 * The signed-out screen, from the Figma "Welcome" screen.
 * Buzzy's pose follows the state: wave (ready), carry-honey (working),
 * sad (failed), half-smile (cancelled or expired), nap (offline).
 */
import { Buzzy } from '@/components/ui/buzzy';
import type { BuzzyPose } from '@/components/ui/buzzy-poses';
import { ErrorBanner } from '@/components/ui/error-banner';
import { useGoogleSignIn } from '@/features/auth/hooks/use-google-sign-in';
import { authStrings } from '@/features/auth/strings';
import type { UserError } from '@/lib/errors/to-user-error';

function poseFor(error: UserError | null, isStarting: boolean): BuzzyPose {
  if (error) {
    if (error.code === 'network_offline') return 'nap';
    return error.severity === 'error' ? 'sad' : 'half-smile';
  }
  return isStarting ? 'carry-honey' : 'wave';
}

export function WelcomeScreen() {
  const { start, isStarting, error } = useGoogleSignIn();

  return (
    <main className="flex min-h-dvh flex-col justify-between bg-ink p-6 text-white">
      <p className="text-caption font-semibold tracking-widest text-gold">CAMPAIGN BUZZ</p>

      <section className="space-y-3">
        <Buzzy pose={poseFor(error, isStarting)} size={176} priority />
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
