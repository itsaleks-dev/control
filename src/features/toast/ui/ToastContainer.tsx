import { useEffect, useState } from "react";

import { subscribeToToasts, type Toast } from "@/features/toast";

import { Stack, ToastItem, ToastDot } from "./ToastContainer.styled";

export function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    return subscribeToToasts(setToasts);
  }, []);

  if (toasts.length === 0) return null;

  return (
    <Stack aria-live="polite" role="status">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} $type={toast.type}>
          <ToastDot $type={toast.type} />
          <div>{toast.message}</div>
        </ToastItem>
      ))}
    </Stack>
  );
}
