/**
 * Money: placeholder until Steps 6 to 8.
 */
import { TopBar } from '@/components/layout/top-bar';
import { EmptyState } from '@/components/ui/empty-state';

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
