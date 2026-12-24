/**
 * Tests for the phone number helpers.
 */
import { describe, expect, it } from 'vitest';
import { maskPhone, normaliseKenyanPhone } from '@/convex/lib/phone';

describe('normaliseKenyanPhone', () => {
  it('accepts the common ways people write a Kenyan number', () => {
    const forms = ['0712345678', '712345678', '254712345678', '+254712345678', '+254 712 345 678'];
    for (const form of forms) {
      expect(normaliseKenyanPhone(form)).toBe('+254712345678');
    }
  });

  it('accepts numbers starting with 01', () => {
    expect(normaliseKenyanPhone('0112345678')).toBe('+254112345678');
  });

  it('rejects numbers that are too short, too long or not Kenyan mobile', () => {
    const bad = ['', '07123', '07123456789', '+14155550123', '0212345678', 'abc'];
    for (const value of bad) {
      expect(normaliseKenyanPhone(value)).toBeNull();
    }
  });
});

describe('maskPhone', () => {
  it('keeps only the country code start and the last three digits', () => {
    expect(maskPhone('+254712345678')).toBe('+254•••••678');
  });
});
