/**
 * Structured logging: one JSON object per line, so logs can be searched by
 * traceId. This is the only place allowed to print to the console.
 * Never log secrets or personal data (phone numbers, message text, receipts).
 */

type Level = 'debug' | 'info' | 'warn' | 'error';

export interface LogFields {
  traceId?: string;
  [key: string]: unknown;
}

function write(level: Level, event: string, fields: LogFields = {}): void {
  if (level === 'debug' && process.env.NODE_ENV === 'production') return;
  const line = JSON.stringify({
    level,
    event,
    time: new Date().toISOString(),
    ...fields,
  });

  if (level === 'error') console.error(line);
  else if (level === 'warn') console.warn(line);
  else console.log(line);
}

export const log = {
  debug: (event: string, fields?: LogFields) => write('debug', event, fields),
  info: (event: string, fields?: LogFields) => write('info', event, fields),
  warn: (event: string, fields?: LogFields) => write('warn', event, fields),
  error: (event: string, fields?: LogFields) => write('error', event, fields),
};

/** Creates a short ID that ties together everything one user action causes. */
export function newTraceId(): string {
  return crypto.randomUUID().slice(0, 8);
}
