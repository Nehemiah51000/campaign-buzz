/**
 * Phone number helpers shared by the app (form checks) and the backend.
 * Pure functions with no Convex code, so both sides can import them.
 * The pilot is Kenya only, so only Kenyan mobile numbers are accepted.
 */

/**
 * Turns a Kenyan mobile number into international format, or returns null.
 * Accepts: 0712345678, 712345678, 254712345678, +254 712 345 678, 0112345678.
 */
export function normaliseKenyanPhone(input: string): string | null {
  const cleaned = input.replace(/[\s()-]/g, '');

  let national: string;
  if (/^\+254\d{9}$/.test(cleaned)) national = cleaned.slice(4);
  else if (/^254\d{9}$/.test(cleaned)) national = cleaned.slice(3);
  else if (/^0\d{9}$/.test(cleaned)) national = cleaned.slice(1);
  else if (/^\d{9}$/.test(cleaned)) national = cleaned;
  else return null;

  // Kenyan mobile numbers start with 7 or 1 after the country code.
  return /^[17]\d{8}$/.test(national) ? `+254${national}` : null;
}

/** Hides the middle of a number for display or logs, e.g. +254•••••678. */
export function maskPhone(e164: string): string {
  return `${e164.slice(0, 4)}•••••${e164.slice(-3)}`;
}
