import type { AppError } from "./error.types";

import { HttpBaseError } from "@/shared/lib/http";

export function normalizeError(e: unknown): AppError {
  if (e instanceof HttpBaseError) {
    return {
      kind: e.kind as any,
      message: e.message,
      status: e.status,
      data: e.data,
      stack: e.stack,
      source: "http",
    };
  }

  if (e instanceof Error) {
    return {
      kind: "UNKNOWN",
      message: e.message,
      stack: e.stack,
      source: "runtime",
    };
  }

  return {
    kind: "UNKNOWN",
    message: String(e),
  };
}
