/**
 * The message catalogue: what the user reads for each error code.
 * Rules (see docs/RULES.md section 12): say what happened, then what to do
 * next. Plain words, no blame, no codes. English now; a Swahili catalogue can
 * mirror this file later.
 */
import type { ErrorCode, Severity } from './app-error';

export interface ErrorMessage {
  /** What happened. */
  title: string;
  /** What the user can do next. */
  action: string;
  severity: Severity;
}

export const ERROR_MESSAGES: Record<ErrorCode, ErrorMessage> = {
  network_offline: {
    title: "You're offline.",
    action: 'Check your connection, then try again.',
    severity: 'warning',
  },
  network_timeout: {
    title: 'That took too long.',
    action: 'Check your connection and try again.',
    severity: 'warning',
  },
  not_signed_in: {
    title: 'Please sign in to continue.',
    action: 'Enter your phone number and we will text you a code.',
    severity: 'info',
  },
  session_expired: {
    title: 'You were signed out.',
    action: 'Sign in again to pick up where you left off.',
    severity: 'info',
  },
  no_access: {
    title: "You don't have access to this.",
    action: 'Ask the campaign leader if you need it.',
    severity: 'error',
  },
  not_found: {
    title: "We couldn't find that.",
    action: 'It may have been removed. Go back and try again.',
    severity: 'error',
  },
  validation_failed: {
    title: 'Some details need fixing.',
    action: 'Check the highlighted fields.',
    severity: 'error',
  },
  rate_limited: {
    title: 'Too many tries.',
    action: 'Wait a minute, then try again.',
    severity: 'warning',
  },
  sms_code_invalid: {
    title: "That code isn't right.",
    action: 'Check the six digits in your text message and try again.',
    severity: 'error',
  },
  sms_code_expired: {
    title: 'That code has expired.',
    action: 'Ask for a new code.',
    severity: 'warning',
  },
  sms_send_failed: {
    title: "We couldn't send the text message.",
    action: 'Check your number and try again in a moment.',
    severity: 'error',
  },
  sign_in_cancelled: {
    title: 'Sign-in was cancelled.',
    action: 'Tap Continue with Google when you are ready.',
    severity: 'info',
  },
  sign_in_expired: {
    title: 'That sign-in took too long.',
    action: 'Please try again.',
    severity: 'warning',
  },
  sign_in_failed: {
    title: "We couldn't sign you in.",
    action: 'Please try again. If it keeps happening, share the reference below.',
    severity: 'error',
  },
  unexpected: {
    title: 'Something went wrong on our side.',
    action: 'Your work is safe. Try again, and share the reference below if it keeps happening.',
    severity: 'error',
  },
};
