/**
 * Tells this deployment to accept the access tokens issued by Convex Auth.
 * The deployment signs them with its own key, so there is no secret to manage.
 */
import { convexAuthProvider } from '@convex-dev/auth/server';
import type { AuthConfig } from 'convex/server';

export default {
  providers: [convexAuthProvider()],
} satisfies AuthConfig;
