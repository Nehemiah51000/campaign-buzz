/**
 * Entry page. All the logic lives in the auth feature; the page only wires it in.
 */
import { AuthGate } from '@/features/auth/components/auth-gate';

export default function HomePage() {
  return <AuthGate />;
}
