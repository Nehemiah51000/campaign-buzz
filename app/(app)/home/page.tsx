'use client';

/**
 * Home: placeholder until Step 5. Holds Sign out for now.
 */
import { TopBar } from '@/components/layout/top-bar';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { useSignOut } from '@/features/auth/hooks/use-session';

export default function HomePage() {
  const signOut = useSignOut();

  return (
    <>
      <TopBar title="Home" />
      <main className="space-y-4 p-4">
        <EmptyState
          pose="wave"
          title="Your campaign home"
          body="The money bar, today list and quick actions arrive in the next steps."
        />
        <Button variant="secondary" onClick={() => void signOut()}>
          Sign out
        </Button>
      </main>
    </>
  );
}
