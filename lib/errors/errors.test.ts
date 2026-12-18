/**
 * Tests for the error system: every code has a message, and different kinds of
 * thrown values become the right thing to show the user.
 */
import { ConvexError } from "convex/values";
import { describe, expect, it } from "vitest";
import { AppError, ERROR_CODES } from "@/lib/errors/app-error";
import { ERROR_MESSAGES } from "@/lib/errors/messages";
import { toUserError } from "@/lib/errors/to-user-error";

describe("error messages", () => {
  it("has a complete message for every error code", () => {
    for (const code of ERROR_CODES) {
      const message = ERROR_MESSAGES[code];
      expect(message.title.length).toBeGreaterThan(0);
      expect(message.action.length).toBeGreaterThan(0);
    }
  });
});

describe("toUserError", () => {
  it("maps an AppError to its message and keeps the trace ID", () => {
    const result = toUserError(
      new AppError("sms_code_invalid", { traceId: "abc12345" }),
    );
    expect(result.code).toBe("sms_code_invalid");
    expect(result.traceId).toBe("abc12345");
    expect(result.retryable).toBe(false);
  });

  it("reads the code from a ConvexError", () => {
    const result = toUserError(new ConvexError({ code: "no_access" }));
    expect(result.code).toBe("no_access");
  });

  it("treats a ConvexError with an unknown code as unexpected", () => {
    const result = toUserError(new ConvexError({ code: "made_up" }));
    expect(result.code).toBe("unexpected");
  });

  it("treats a failed fetch as a network problem that can be retried", () => {
    const result = toUserError(new TypeError("Failed to fetch"));
    expect(result.code).toBe("network_offline");
    expect(result.retryable).toBe(true);
  });

  it("falls back to the generic message for anything unknown", () => {
    const result = toUserError(new Error("boom"), "trace001");
    expect(result.code).toBe("unexpected");
    expect(result.traceId).toBe("trace001");
  });
});
