import { ReactNode, useEffect } from "react";
import { logger } from "@/shared/lib/logger/logger";
import { showToast } from "@/features/toast";
import { useAnalytics } from "../AnalyticsProvider/AnalyticsContext";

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
