export type ToastType = "success" | "error" | "warning" | "info" | "custom";

export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export type ToastAnimation =
  | "fade"
  | "slide-left"
  | "slide-right"
  | "slide-up"
  | "slide-down"
  | "scale";

export type Toast = {
  id: string;
  type: ToastType;
  message: string;
  title?: string;
  icon?: string;
  duration?: number;
  persistent?: boolean;
  position?: ToastPosition;
  animation?: ToastAnimation;
  closable?: boolean;
  pauseOnHover?: boolean;
  pauseOnFocusLoss?: boolean;
  meta?: Record<string, unknown>;
};

export type ToastOptions = Omit<Toast, "id" | "type"> & {
  id?: string;
};

export type ToastUIProps = {
  toasts: Toast[];
  position?: ToastPosition;
  maxVisible?: number;
};

export type ToastState = {
  toasts: Toast[];
};

export type ToastActions = {
  show: (type: ToastType, message: string, options?: ToastOptions) => void;
  success: (message: string, options?: ToastOptions) => void;
  error: (message: string, options?: ToastOptions) => void;
  warning: (message: string, options?: ToastOptions) => void;
  info: (message: string, options?: ToastOptions) => void;
  custom: (message: string, options?: ToastOptions) => void;
  remove: (id: string) => void;
  clearAll: () => void;
};

export type ToastStore = ToastState & ToastActions;
