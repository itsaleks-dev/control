import { BrowserRouter } from "react-router-dom";
import { Suspense } from "react";

import { AppLoader } from "@/shared/ui/AppLoader";

export function RouterProvider({ children }: { children: React.ReactNode }) {
  return (
    <BrowserRouter>
      <Suspense fallback={<AppLoader fullscreen />}>{children}</Suspense>
    </BrowserRouter>
  );
}
