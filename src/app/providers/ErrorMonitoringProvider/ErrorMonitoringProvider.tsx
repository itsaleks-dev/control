import { ReactNode, useEffect } from "react";

import { useAnalytics } from "@/app/providers/AnalyticsProvider";

import { logger } from "@/shared/lib/logger/logger";
import { showToast } from "@/features/toast";

export function ErrorMonitoringProvider({ children }: { children: ReactNode }) {
  const analytics = useAnalytics();

  useEffect(() => {
    return logger.subscribe((error) => {
      showToast("error", error.message);
      analytics.track({ type: "error", error });
    });
  }, []);

  return <>{children}</>;
}
