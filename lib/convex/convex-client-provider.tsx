'use client';

/**
 * Connects the whole app to Convex.
 * Convex keeps live queries open over a WebSocket, so this is a client
 * component and the client is created once, outside the component.
 *
 * It lives in lib/ because it is an adapter: if we ever change backend, this
 * is one of the few files that changes. In the sign-in step it will be
 * swapped for the version that also handles login.
 */
import { ConvexProvider, ConvexReactClient } from 'convex/react';
import type { ReactNode } from 'react';

const convex = new ConvexReactClient(
  process.env.NEXT_PUBLIC_CONVEX_URL as string,
);

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  return <ConvexProvider client={convex}>{children}</ConvexProvider>;
}
