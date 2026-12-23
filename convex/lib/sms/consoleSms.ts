/**
 * Development-only "SMS provider": prints the message instead of sending it,
 * so we can read codes in the Convex logs without paying for SMS.
 *
 * It prints the full text and phone number, so it must never be switched on in
 * production. getSmsAdapter.ts only uses it when SMS_PROVIDER is "console".
 */
import { log } from '../log';
import type { SmsAdapter } from './smsAdapter';

export const consoleSms: SmsAdapter = {
  async send(message) {
    log.info('sms.console', { to: message.to, text: message.text });
    return { ok: true };
  },
};
