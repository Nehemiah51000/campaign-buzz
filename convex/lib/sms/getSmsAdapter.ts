/**
 * Chooses the SMS provider from the SMS_PROVIDER setting of this Convex
 * deployment. Set it with:
 *   pnpm exec convex env set SMS_PROVIDER console
 * Africa's Talking is added here when we build SMS alerts.
 */
import { readEnv } from '../env';
import { consoleSms } from './consoleSms';
import type { SmsAdapter } from './smsAdapter';

export function getSmsAdapter(): SmsAdapter {
  const provider = readEnv('SMS_PROVIDER');

  switch (provider) {
    case 'console':
      return consoleSms;
    default:
      throw new Error(
        `SMS_PROVIDER is "${provider ?? ''}". Set it with: pnpm exec convex env set SMS_PROVIDER console`,
      );
  }
}
