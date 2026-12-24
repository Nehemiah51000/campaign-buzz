/**
 * Tests for the email helper.
 */
import { describe, expect, it } from 'vitest';
import { normaliseEmail } from '@/convex/lib/email';

describe('normaliseEmail', () => {
  it('trims and lower-cases', () => {
    expect(normaliseEmail('  Nesh@Gmail.COM ')).toBe('nesh@gmail.com');
  });

  it('rejects text that is not an email', () => {
    for (const value of ['', 'no-at-sign', 'a@b', 'a b@c.com']) {
      expect(normaliseEmail(value)).toBeNull();
    }
  });
});
