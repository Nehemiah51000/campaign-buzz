/**
 * Trips: placeholder until Steps 9 and 10.
 */
import { TopBar } from '@/components/layout/top-bar';
import { EmptyState } from '@/components/ui/empty-state';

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
