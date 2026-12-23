/**
 * The one error type used across Campaign Buzz.
 *
 * Expected failures (the user or the network can fix them) get a specific
 * code. Anything else is treated as unexpected and shown with a generic message.
 * When you add a code here, add its message in messages.ts. A test enforces it.
 */

export const ERROR_CODES = [
  'network_offline',
  'network_timeout',
  'not_signed_in',
  'session_expired',
  'no_access',
  'not_found',
  'validation_failed',
  'rate_limited',
  'sms_code_invalid',
  'sms_code_expired',
  'sms_send_failed',
  'sign_in_cancelled',
  'sign_in_expired',
  'sign_in_failed',
  'unexpected',
] as const;

export type ErrorCode = (typeof ERROR_CODES)[number];

export type Severity = 'info' | 'warning' | 'error';

export interface AppErrorOptions {
  /** Short ID that links this error to the backend log lines. */
  traceId?: string;
  /** For form errors: the field to point at. */
  field?: string;
  /** Safe extra details for logs. Never put personal data or secrets here. */
  context?: Record<string, string | number | boolean>;
  /** The original error, kept for logs. */
  cause?: unknown;
}

export class AppError extends Error {
  readonly code: ErrorCode;
  readonly traceId?: string;
  readonly field?: string;
  readonly context?: Record<string, string | number | boolean>;

  constructor(code: ErrorCode, options: AppErrorOptions = {}) {
    super(code, { cause: options.cause });
    this.name = 'AppError';
    this.code = code;
    this.traceId = options.traceId;
    this.field = options.field;
    this.context = options.context;
  }
}

/** True when the value is one of the codes above. */
export function isErrorCode(value: unknown): value is ErrorCode {
  return typeof value === 'string' && (ERROR_CODES as readonly string[]).includes(value);
}
