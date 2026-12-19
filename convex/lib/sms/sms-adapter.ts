/**
 * The contract every SMS provider must follow.
 * The rest of the backend only knows this interface, so changing provider
 * (Africa's Talking today, something else later) means writing one new file
 * and changing one line in get-sms-adapter.ts.
 */

export interface SmsMessage {
  /** International format, for example +254712345678. */
  to: string;
  text: string;
}

export type SmsResult =
  | { ok: true; providerMessageId?: string }
  | { ok: false; reason: 'invalid_number' | 'provider_error' };

export interface SmsAdapter {
  send(message: SmsMessage): Promise<SmsResult>;
}
