/**
 * Email helpers. Pure functions, usable by the backend and the app.
 */

/** Trims and lower-cases an email, or returns null when it does not look like one. */
export function normaliseEmail(input: string): string | null {
  const email = input.trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}
