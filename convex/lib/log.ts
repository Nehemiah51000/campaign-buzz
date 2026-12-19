/**
 * Structured logging for Convex functions: one JSON object per line, so logs
 * can be searched by traceId in the Convex dashboard. Same format as lib/log.ts.
 * Never log secrets or personal data.
 */

type Level = 'debug' | 'info' | 'warn' | 'error';

export interface LogFields {
  traceId?: string;
  [key: string]: unknown;
}

function write(level: Level, event: string, fields: LogFields = {}): void {
  const line = JSON.stringify({ level, event, time: new Date().toISOString(), ...fields });
  /* eslint-disable no-console -- the logger is the one allowed place */
  if (level === 'error') console.error(line);
  else if (level === 'warn') console.warn(line);
  else console.log(line);
  /* eslint-enable no-console */
}

export const log = {
  debug: (event: string, fields?: LogFields) => write('debug', event, fields),
  info: (event: string, fields?: LogFields) => write('info', event, fields),
  warn: (event: string, fields?: LogFields) => write('warn', event, fields),
  error: (event: string, fields?: LogFields) => write('error', event, fields),
};
