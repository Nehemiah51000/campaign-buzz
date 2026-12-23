/**
 * Tests the mapping from Convex Auth sign-in problems to our messages.
 */
import { describe, expect, it } from 'vitest';
import { flowErrorToUserError } from '@/features/auth/flow-errors';

describe('flowErrorToUserError', () => {
  it('treats a cancelled sign-in as gentle information', () => {
    const result = flowErrorToUserError('ACCESS_DENIED');
    expect(result.code).toBe('sign_in_cancelled');
    expect(result.severity).toBe('info');
  });

  it('lets the user retry an expired sign-in', () => {
    const result = flowErrorToUserError('EXPIRED');
    expect(result.code).toBe('sign_in_expired');
    expect(result.retryable).toBe(true);
  });

  it('falls back to a generic failure for unknown codes and keeps the trace ID', () => {
    const result = flowErrorToUserError('SOMETHING_NEW', 'abc12345');
    expect(result.code).toBe('sign_in_failed');
    expect(result.traceId).toBe('abc12345');
  });
});
