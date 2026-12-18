/**
 * Reads configuration from environment variables in one place.
 *
 * Why: a missing value should fail early with a message that says exactly what
 * to fix, instead of a confusing error deep inside a library.
 *
 * Next.js only inlines NEXT_PUBLIC_ variables when they are written out in full
 * (process.env.NEXT_PUBLIC_X), so each one is read here by its full name.
 */

function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Copy .env.example to .env.local and fill it in.`,
    );
  }
  return value;
}

export const env = {
  convexUrl: required(
    "NEXT_PUBLIC_CONVEX_URL",
    process.env.NEXT_PUBLIC_CONVEX_URL,
  ),
} as const;
