export const TOAST_TYPES = {
  SUCCESS: "success",
  ERROR: "error",
  INFO: "info",
  WARNING: "warning",
} as const;

export type ToastType = (typeof TOAST_TYPES)[keyof typeof TOAST_TYPES];

export type Toast = {
  id: string;
  type: ToastType;
  message: string;
};

export type ToastPromiseMessages<T = unknown> = {
  loading: string;
  success: string | ((result: T) => string);
  error: string | ((error: unknown) => string);
};
