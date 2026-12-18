/**
 * Tests for app constants and feature switches.
 * These guard decisions we have already made (seat list, pilot counties,
 * features hidden in Phase 1) so nobody changes them by accident.
 */
import { describe, expect, it } from 'vitest';
import { PILOT_COUNTIES, SEATS } from '@/config/app';
import { features, isEnabled } from '@/config/features';

describe('app config', () => {
  it('lists seats from Governor down and has no President', () => {
    const ids: string[] = SEATS.map((seat) => seat.id);
    expect(ids[0]).toBe('governor');
    expect(ids).not.toContain('president');
  });

  it('covers the two pilot counties', () => {
    const ids = PILOT_COUNTIES.map((county) => county.id);
    expect(ids).toEqual(['nairobi', 'uasin-gishu']);
  });
});

describe('feature switches', () => {
  it('keeps the modules hidden in Phase 1 switched off', () => {
    const hidden = [
      'approvals',
      'stock',
      'chat',
      'volunteers',
      'aiPlanner',
    ] as const;
    for (const key of hidden) {
      expect(isEnabled(key)).toBe(false);
    }
  });

  it('reads values from the features table', () => {
    expect(isEnabled('money')).toBe(features.money);
  });
});
