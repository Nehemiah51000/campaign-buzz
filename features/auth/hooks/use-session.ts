/**
 * Session hooks: the one place screens learn who is signed in.
 * Screens use these; they never import Convex themselves.
 */
import { useAuthActions } from '@convex-dev/auth/react';
import { useConvexAuth, useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';

/** Whether sign-in is still being checked, and whether someone is signed in. */
export function useAuthStatus() {
  const { isLoading, isAuthenticated } = useConvexAuth();
  return { isLoading, isAuthenticated };
}

/** The function that signs the user out. */
export function useSignOut() {
  const { signOut } = useAuthActions();
  return signOut;
}

/** The signed-in user, null if none, undefined while loading or signed out. */
export function useCurrentUser() {
  const { isAuthenticated } = useConvexAuth();
  return useQuery(api.users.getCurrentUser, isAuthenticated ? {} : 'skip');
}
