import type { Toast } from "@/features/toast";

export type ToastType = Toast["type"];

export const TOAST_BG: Record<ToastType, string> = {
  success: "rgba(209, 250, 229, 0.92)",
  error: "rgba(254, 226, 226, 0.92)",
  warning: "rgba(255, 247, 219, 0.92)",
  info: "rgba(255, 255, 255, 0.92)",
};

export const TOAST_DOT: Record<ToastType, string> = {
  success: "#16a34a",
  error: "#dc2626",
  warning: "#d97706",
  info: "#2563eb",
};
