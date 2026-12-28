/**
 * Shown when a page does not exist (or when a dev-only page is opened in
 * production).
 */
import Link from 'next/link';
import { ERROR_MESSAGES } from '@/lib/errors/messages';
import { Buzzy } from '@/components/ui/buzzy';

export default function NotFound() {
  const text = ERROR_MESSAGES.not_found;

  return (
    <main className="mx-auto max-w-97.5 space-y-3 p-4">
      <Buzzy pose="sad" size={120} />
      <h1 className="text-title font-semibold">{text.title}</h1>
      <p className="text-body">{text.action}</p>
      <Link
        href="/"
        className="flex min-h-touch w-full items-center justify-center rounded-button bg-primary font-semibold text-white"
      >
        Go to the start
      </Link>
    </main>
  );
}
