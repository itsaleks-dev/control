import { useMemo } from "react";

import { showToast } from "./toast.bus";
import { TOAST_TYPES, type ToastType } from "./toast.types";

export function useToast() {
  return useMemo(
    () => ({
      show: (type: ToastType, message: string, duration?: number) =>
        showToast(type, message, duration),

      success: (message: string, duration?: number) =>
        showToast(TOAST_TYPES.SUCCESS, message, duration),

      error: (message: string, duration?: number) =>
        showToast(TOAST_TYPES.ERROR, message, duration),

      info: (message: string, duration?: number) => showToast(TOAST_TYPES.INFO, message, duration),

      warning: (message: string, duration?: number) =>
        showToast(TOAST_TYPES.WARNING, message, duration),
    }),
    [],
  );
}
