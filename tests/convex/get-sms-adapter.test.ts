/**
 * Tests that the right SMS provider is chosen and that a missing setting
 * fails with a message that says how to fix it.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getSmsAdapter } from '@/convex/lib/sms/getSmsAdapter';

// Keep test output quiet: the console adapter logs through this module.
vi.mock('@/convex/lib/log', () => ({
  log: { debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() },
}));

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('getSmsAdapter', () => {
  it('uses the console adapter when SMS_PROVIDER is console', async () => {
    vi.stubEnv('SMS_PROVIDER', 'console');
    const result = await getSmsAdapter().send({ to: '+254712345678', text: 'test' });
    expect(result.ok).toBe(true);
  });

  it('fails with a clear message when SMS_PROVIDER is missing', () => {
    vi.stubEnv('SMS_PROVIDER', '');
    expect(() => getSmsAdapter()).toThrow(/SMS_PROVIDER/);
  });
});
