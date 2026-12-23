/**
 * Starts Google sign-in and turns every failure into a message we can show.
 * Failures can happen when starting (returned by the call) or after Google
 * sends the person back (reported through flowError).
 */
import { useOauth, useSignInWithGoogle } from '@convex-dev/auth/methods/google/react';
import { useCallback, useState } from 'react';
import { api } from '@/convex/_generated/api';
import { flowErrorToUserError } from '@/features/auth/flow-errors';
import { AppError } from '@/lib/errors/app-error';
import { toUserError, type UserError } from '@/lib/errors/to-user-error';
import { log, newTraceId } from '@/lib/log';

export function useGoogleSignIn() {
  const { signIn } = useSignInWithGoogle(api.auth);
  const { flowError } = useOauth();
  const [isStarting, setIsStarting] = useState(false);
  const [startError, setStartError] = useState<UserError | null>(null);

  const start = useCallback(async () => {
    const traceId = newTraceId();
    setStartError(null);
    setIsStarting(true);
    try {
      const result = await signIn();
      if (result.status !== 'redirect') {
        log.warn('auth.google.start_failed', { traceId });
        setStartError(toUserError(new AppError('sign_in_failed', { traceId }), traceId));
      }
    } catch (error) {
      log.error('auth.google.start_threw', { traceId });
      setStartError(toUserError(error, traceId));
    } finally {
      setIsStarting(false);
    }
  }, [signIn]);

  const error = startError ?? (flowError ? flowErrorToUserError(flowError.error) : null);

  return { start, isStarting, error };
}
