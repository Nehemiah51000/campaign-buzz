/**
 * Development-only "SMS provider": prints the message instead of sending it,
 * so we can read sign-in codes in the Convex logs without paying for SMS.
 *
 * It prints the full text, including codes and phone numbers, so it must
 * never be switched on in production. get-sms-adapter.ts only uses it when
 * SMS_PROVIDER is "console".
 */
import { log } from '../log';
import type { SmsAdapter } from './sms-adapter';

export const consoleSms: SmsAdapter = {
  async send(message) {
    log.info('sms.console', { to: message.to, text: message.text });
    return { ok: true };
  },
};
