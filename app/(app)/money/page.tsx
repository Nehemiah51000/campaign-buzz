/**
 * Money: placeholder until Steps 6 to 8.
 */
import { TopBar } from '@/components/layout/top-bar';
import { EmptyState } from '@/components/ui/empty-state';

export const instant = false; // this layout is not instant because it needs to check access before rendering

export default function MoneyPage() {
  return (
    <>
      <TopBar title="Money" />
      <main className="p-4">
        <EmptyState
          pose="coin"
          title="No spending yet"
          body="Add an expense and watch the legal limit bar move."
        />
      </main>
    </>
  );
}
