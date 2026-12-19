/**
 * Chooses the SMS provider from the SMS_PROVIDER setting of this Convex
 * deployment. Set it with:
 *   pnpm exec convex env set SMS_PROVIDER console
 * Africa's Talking is added here when its account is ready.
 */
import { consoleSms } from './console-sms';
import type { SmsAdapter } from './sms-adapter';

export function getSmsAdapter(): SmsAdapter {
  const provider = process.env.SMS_PROVIDER;

  switch (provider) {
    case 'console':
      return consoleSms;
    default:
      throw new Error(
        `SMS_PROVIDER is "${provider ?? ''}". Set it with: pnpm exec convex env set SMS_PROVIDER console`,
      );
  }
}
