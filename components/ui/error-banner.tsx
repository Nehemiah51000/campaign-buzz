/**
 * Shows an error or warning the way docs/RULES.md section 12 asks: what
 * happened, what to do next, a reference, and Retry when it can help.
 * Errors are announced with role="alert"; gentler messages with role="status".
 */
import type { UserError } from '@/lib/errors/to-user-error';

const BAR = {
  info: 'border-info',
  warning: 'border-warning',
  error: 'border-danger',
} as const;

export function ErrorBanner({ error, onRetry }: { error: UserError; onRetry?: () => void }) {
  return (
    <div
      role={error.severity === 'error' ? 'alert' : 'status'}
      className={`rounded-card border-l-4 bg-card p-3 text-ink ${BAR[error.severity]}`}
    >
      <p className="text-body font-semibold">{error.title}</p>
      <p className="text-body">{error.action}</p>
      {error.traceId ? (
        <p className="mt-1 text-caption text-muted">Reference: {error.traceId}</p>
      ) : null}
      {onRetry && error.retryable ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 min-h-touch rounded-button border border-line px-4 font-semibold"
        >
          Try again
        </button>
      ) : null}
    </div>
  );
}
