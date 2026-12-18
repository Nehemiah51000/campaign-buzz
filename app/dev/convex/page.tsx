/**
 * Developer-only page. Open /dev/convex while running `pnpm dev`.
 * Shows a 404 in production.
 */
import { notFound } from 'next/navigation';
import { ConvexStatus } from '@/components/dev/convex-status';

export default function ConvexCheckPage() {
  if (process.env.NODE_ENV === 'production') notFound();

  return (
    <main className="mx-auto max-w-[390px] space-y-2 p-4">
      <h1 className="text-title font-semibold">Convex connection</h1>
      <ConvexStatus />
    </main>
  );
}
