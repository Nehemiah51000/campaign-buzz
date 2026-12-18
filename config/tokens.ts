/**
 * Design token values that JavaScript needs (for example map colours and
 * animation timings). CSS reads the same values from app/globals.css.
 * A test (tokens.test.ts) fails if the two files drift apart.
 */

export const colors = {
  ivory: '#F5F0E6',
  card: '#FBF8F2',
  line: '#E2DCCF',
  ink: '#0A1422',
  muted: '#5B6472',
  primary: '#6F001B',
  green: '#0F3D34',
  gold: '#B8860B',
  success: '#16A34A',
  warning: '#D97706',
  danger: '#D92D20',
  info: '#0284C7',
} as const;

/** Motion durations in milliseconds. */
export const motion = {
  press: 120,
  fast: 150,
  base: 180,
  sheet: 225,
} as const;

/** Layout sizes in pixels. */
export const layout = {
  touchTarget: 48,
  phoneWidth: 390,
  tabletWidth: 768,
} as const;
