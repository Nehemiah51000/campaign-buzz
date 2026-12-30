/**
 * Trips: placeholder until Steps 9 and 10.
 */
import { TopBar } from '@/components/layout/top-bar';
import { EmptyState } from '@/components/ui/empty-state';

export const instant = false; // this layout is not instant because it needs to check access before rendering

export default function TripsPage() {
  return (
    <>
      <TopBar title="Trips" />
      <main className="p-4">
        <EmptyState
          pose="compass"
          title="No trips yet"
          body="Plan a route and see the fuel cost before you leave."
        />
      </main>
    </>
  );
}
