'use client';

/**
 * Shows whether the app can reach Convex. Developer use only.
 */
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';

export function ConvexStatus() {
  const result = useQuery(api.system.ping);

  if (result === undefined) {
    return <p className='text-body text-muted'>Connecting...</p>;
  }
  return (
    <p className='text-body font-semibold text-green'>
      {result.ok ? 'Connected to Convex' : 'Unexpected reply'}
    </p>
  );
}
