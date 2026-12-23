/**
 * Sign-in functions the app calls. The core gives sign-out, session refresh
 * and "am I signed in"; the Google method adds the two OAuth steps.
 */
import { setupConvexAuth } from '@convex-dev/auth/server';
import { setupGoogle } from '@convex-dev/auth/methods/google/server';
import { components, internal } from './_generated/api';
import { env } from './_generated/server';

// The origin sign-in may return to. Set SITE_URL on the deployment for other hosts.
const SITE_URL = env.SITE_URL ?? 'http://localhost:3000';

const auth = setupConvexAuth({ component: components.auth });
export const { signOut, refreshSession, isAuthenticated } = auth;

export const { startSignInWithGoogle, completeSignInWithGoogle } = setupGoogle(auth, {
  component: components.authGoogle,
  allowedRedirectOrigins: [SITE_URL],
}).attachUserCallbacks({ createUser: internal.users.createUser });
