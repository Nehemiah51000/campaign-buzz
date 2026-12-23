/**
 * Turns anything that was thrown into something the UI can show.
 * Used everywhere an error is caught, so every screen speaks the same way.
 */
import { ConvexError, type Value } from 'convex/values';
import { AppError, isErrorCode, type ErrorCode, type Severity } from './app-error';
import { ERROR_MESSAGES } from './messages';

export interface UserError {
  code: ErrorCode;
  title: string;
  action: string;
  severity: Severity;
  /** True when pressing Retry can plausibly work. */
  retryable: boolean;
  /** Short reference the user can quote. */
  traceId?: string;
  /** For form errors: the field to point at. */
  field?: string;
}

const RETRYABLE: ReadonlySet<ErrorCode> = new Set<ErrorCode>([
  'network_offline',
  'network_timeout',
  'rate_limited',
  'sms_send_failed',
  'sign_in_expired',
  'sign_in_failed',
  'unexpected',
]);

/** Reads a code from the data attached to a Convex error, if it has one. */
function codeFromConvexError(error: ConvexError<Value>): ErrorCode | undefined {
  const data = error.data;
  if (typeof data === 'object' && data !== null && 'code' in data && isErrorCode(data.code)) {
    return data.code;
  }
  return undefined;
}

function looksLikeNetworkFailure(error: unknown): boolean {
  // Some environments (Node 21+, tests) have `navigator` but no `onLine`,
  // so only an explicit false means "offline".
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return true;
  return error instanceof TypeError && /fetch|network/i.test(error.message);
}

export function toUserError(error: unknown, traceId?: string): UserError {
  let code: ErrorCode = 'unexpected';
  let field: string | undefined;
  let id = traceId;

  if (error instanceof AppError) {
    code = error.code;
    field = error.field;
    id = error.traceId ?? traceId;
  } else if (error instanceof ConvexError) {
    code = codeFromConvexError(error) ?? 'unexpected';
  } else if (looksLikeNetworkFailure(error)) {
    code = 'network_offline';
  }

  const message = ERROR_MESSAGES[code];
  return {
    code,
    title: message.title,
    action: message.action,
    severity: message.severity,
    retryable: RETRYABLE.has(code),
    traceId: id,
    field,
  };
}
