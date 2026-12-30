/**
 * Full-screen loading state: Buzzy carrying honey and a short line.
 */
import { Buzzy } from '@/components/ui/buzzy';
import { authStrings } from '@/features/auth/strings';

export function LoadingScreen() {
  return (
    <main
      role="status"
      className="flex min-h-dvh flex-col items-center justify-center gap-3 p-6 text-body text-muted"
    >
      <Buzzy pose="carry-honey" size={120} priority />
      <p>{authStrings.signingIn}</p>
    </main>
  );
}
