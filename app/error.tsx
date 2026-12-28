'use client';

/**
 * Shown when something unexpected breaks while a page is drawing.
 * It keeps the message calm, offers one action, and shows a short reference
 * the user can quote. It never shows technical details.
 */
import { useEffect } from 'react';
import { ERROR_MESSAGES } from '@/lib/errors/messages';
import { log } from '@/lib/log';
import { Buzzy } from '@/components/ui/buzzy';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the kind of error and Next.js's reference, not the message text.
    log.error('ui.render_error', { name: error.name, digest: error.digest });
  }, [error]);

  const text = ERROR_MESSAGES.unexpected;

  return (
    <main role="alert" className="mx-auto max-w-97.5 space-y-3 p-4">
      <Buzzy pose="sad" size={120} />
      <h1 className="text-title font-semibold">{text.title}</h1>
      <p className="text-body">{text.action}</p>
      {error.digest ? <p className="text-caption text-muted">Reference: {error.digest}</p> : null}
      <button
        type="button"
        onClick={reset}
        className="min-h-touch w-full rounded-button bg-primary font-semibold text-white"
      >
        Try again
      </button>
    </main>
  );
}
