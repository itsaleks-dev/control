import type { Middleware } from "@reduxjs/toolkit";

import { normalizeError } from "./error.normalize";
import { logger } from "./logger";

export const reduxErrorMiddleware: Middleware = () => (next) => (action) => {
  if (
    typeof action === "object" &&
    action !== null &&
    "type" in action &&
    typeof (action as any).type === "string" &&
    (action as any).type.endsWith("/rejected")
  ) {
    const a = action as { payload?: unknown; error?: unknown };
    logger.report(normalizeError(a.payload ?? a.error));
  }

  return next(action);
};
