'use client';

/**
 * Connects the whole app to Convex and to sign-in.
 * Convex keeps live queries open over a WebSocket, so this is a client
 * component and the client is created once, outside the component.
 * It lives in lib/ because it is an adapter: swapping backend or sign-in
 * touches this file, not the screens.
 */
import { ConvexAuthProvider } from '@convex-dev/auth/react';
import { ConvexReactClient } from 'convex/react';
import type { ReactNode } from 'react';
import { api } from '@/convex/_generated/api';
import { env } from '@/lib/env';

const convex = new ConvexReactClient(env.convexUrl);

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  return (
    <ConvexAuthProvider
      client={convex}
      api={{
        refreshSession: api.auth.refreshSession,
        signOut: api.auth.signOut,
        isAuthenticated: api.auth.isAuthenticated,
      }}
    >
      {children}
    </ConvexAuthProvider>
  );
}
