/**
 * Guards the Buzzy pictures: every pose has a file, the files stay small, and
 * the size table is complete.
 */
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { BUZZY_POSES, BUZZY_SIZES } from '@/components/ui/buzzy-poses';

const MAX_BYTES = 30 * 1024;

describe('Buzzy assets', () => {
  it('has a picture for every pose, inside the size budget', () => {
    for (const pose of BUZZY_POSES) {
      const file = join(process.cwd(), 'public', 'buzzy', `${pose}.webp`);
      expect(existsSync(file), `${pose}.webp is missing`).toBe(true);
      expect(statSync(file).size, `${pose}.webp is too big`).toBeLessThan(MAX_BYTES);
    }
  });

  it('lists a size for every pose', () => {
    expect(Object.keys(BUZZY_SIZES).sort()).toEqual([...BUZZY_POSES].sort());
  });
});
