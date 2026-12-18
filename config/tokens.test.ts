/**
 * Guards against drift between config/tokens.ts and app/globals.css.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { colors, motion } from '@/config/tokens';

const css = readFileSync(join(process.cwd(), 'app', 'globals.css'), 'utf8');

/** Reads the value of a CSS variable such as --color-ink from globals.css. */
function cssVar(name: string): string | undefined {
    return css.match(new RegExp(`${name}:\\s*([^;]+);`))?.[1]?.trim();
}

describe('design tokens', () => {
  it('keeps every colour identical in tokens.ts and globals.css', () => {
    for (const [name, hex] of Object.entries(colors)) {
      expect(cssVar(`--color-${name}`)?.toLowerCase()).toBe(hex.toLowerCase());
    }
  });

  it('keeps motion durations identical in tokens.ts and globals.css', () => {
    expect(cssVar('--duration-press')).toBe(`${motion.press}ms`);
    expect(cssVar('--duration-fast')).toBe(`${motion.fast}ms`);
    expect(cssVar('--duration-base')).toBe(`${motion.base}ms`);
    expect(cssVar('--duration-sheet')).toBe(`${motion.sheet}ms`);
  });
});
