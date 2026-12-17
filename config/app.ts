/**
 * App-wide constants for Campaign Buzz.
 * Keep values here instead of scattering them through components, so changing
 * the pilot scope later is a one-file edit.
 */

export const APP_NAME = 'Campaign Buzz';

/**
 * Seats supported in the pilot, highest first (matches the Figma seat picker).
 * President is added after the pilot.
 */
export const SEATS = [
  { id: 'governor', label: 'Governor' },
  { id: 'senator', label: 'Senator' },
  { id: 'woman-rep', label: 'Woman Rep' },
  { id: 'mp', label: 'MP' },
  { id: 'mca', label: 'MCA' },
] as const;

export type SeatId = (typeof SEATS)[number]['id'];

/** Pilot counties. More counties are added after the pilot. */
export const PILOT_COUNTIES = [
  { id: 'nairobi', label: 'Nairobi' },
  { id: 'uasin-gishu', label: 'Uasin Gishu' },
] as const;

export type CountyId = (typeof PILOT_COUNTIES)[number]['id'];
