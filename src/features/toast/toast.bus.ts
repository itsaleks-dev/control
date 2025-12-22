import type { Toast, ToastPromiseMessages, ToastType } from "./toast.types";
import { TOAST_TYPES } from "./toast.types";

type Listener = (toasts: Toast[]) => void;

let toasts: Toast[] = [];
const listeners = new Set<Listener>();

const DEFAULT_DURATION = 2200;

function createId(): string {
  return Math.random().toString(36).slice(2);
}

function notify(): void {
  listeners.forEach((listener) => listener(toasts));
}

function removeToast(id: string): void {
  toasts = toasts.filter((t) => t.id !== id);
  notify();
}

function autoRemove(id: string, duration: number): void {
  if (duration <= 0) return;
  setTimeout(() => removeToast(id), duration);
}

function replaceToast(id: string, patch: Pick<Toast, "type" | "message">): void {
  toasts = toasts.map((t) => (t.id === id ? { ...t, ...patch } : t));
  notify();
}

export function showToast(
  type: ToastType,
  message: string,
  duration: number = DEFAULT_DURATION,
): void {
  const toast: Toast = {
    id: createId(),
    type,
    message,
  };

  toasts = [...toasts, toast];
  notify();
  autoRemove(toast.id, duration);
}

export function showPromiseToast<T>(
  promise: Promise<T>,
  messages: ToastPromiseMessages<T>,
  duration: number = DEFAULT_DURATION,
): void {
  const id = createId();

  toasts = [
    ...toasts,
    {
      id,
      type: TOAST_TYPES.INFO,
      message: messages.loading,
    },
  ];
  notify();

  promise
    .then((result) => {
      replaceToast(id, {
        type: TOAST_TYPES.SUCCESS,
        message:
          typeof messages.success === "function" ? messages.success(result) : messages.success,
      });

      autoRemove(id, duration);
    })
    .catch((error) => {
      replaceToast(id, {
        type: TOAST_TYPES.ERROR,
        message: typeof messages.error === "function" ? messages.error(error) : messages.error,
      });

      autoRemove(id, duration);
    });
}

export function subscribeToToasts(listener: Listener): () => void {
  listeners.add(listener);
  listener(toasts);

  return () => {
    listeners.delete(listener);
  };
}
