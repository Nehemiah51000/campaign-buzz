/**
 * Registers the Convex components we use. Each sign-in method adds its own
 * component here. Settings are declared in `env` and read from the deployment's
 * environment variables (see `pnpm exec convex env set`).
 */
import authGoogle from '@convex-dev/auth/components/google/convex.config.js';
import auth from '@convex-dev/auth/convex.config.js';
import { defineApp } from 'convex/server';
import { v } from 'convex/values';

const app = defineApp({
  env: {
    AUTH_GOOGLE_CLIENT_ID: v.string(),
    AUTH_GOOGLE_CLIENT_SECRET: v.string(),
    // Where the app runs. Sign-in returns here. Defaults in auth.ts.
    SITE_URL: v.optional(v.string()),
  },
});

app.use(auth);

// The prefix decides the callback address registered with Google:
// <CONVEX_SITE_URL>/oauth/google/callback
app.use(authGoogle, {
  httpPrefix: '/oauth/google',
  env: {
    CLIENT_ID: app.env.AUTH_GOOGLE_CLIENT_ID,
    CLIENT_SECRET: app.env.AUTH_GOOGLE_CLIENT_SECRET,
  },
});

export default app;
