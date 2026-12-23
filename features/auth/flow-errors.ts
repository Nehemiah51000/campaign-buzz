/**
 * Turns the codes Convex Auth reports after a Google sign-in attempt into our
 * own errors, so the screen speaks the same way everywhere.
 */
import { AppError, type ErrorCode } from '@/lib/errors/app-error';
import { toUserError, type UserError } from '@/lib/errors/to-user-error';

const CODES: Record<string, ErrorCode> = {
  ACCESS_DENIED: 'sign_in_cancelled',
  EXPIRED: 'sign_in_expired',
  INVALID_FLOW: 'sign_in_failed',
  OTHER_ERROR: 'sign_in_failed',
};

export function flowErrorToUserError(flowError: string, traceId?: string): UserError {
  const code = CODES[flowError] ?? 'sign_in_failed';
  return toUserError(new AppError(code, { traceId }), traceId);
}
