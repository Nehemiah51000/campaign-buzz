/**
 * Layout for every signed-in screen: the access check, a phone-width column
 * and the bottom tab bar.
 */
import type { ReactNode } from 'react';
import { BottomTabBar } from '@/components/layout/bottom-tab-bar';
import { RequireAccess } from '@/features/auth/components/require-access';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <RequireAccess>
      <div className="mx-auto min-h-dvh max-w-[390px] pb-24">{children}</div>
      <BottomTabBar />
    </RequireAccess>
  );
}
