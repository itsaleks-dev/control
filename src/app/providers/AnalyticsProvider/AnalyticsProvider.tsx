import { AnalyticsContext } from "./AnalyticsContext";
import { analyticsClient } from "@/shared/lib/analytics/analytics.client";

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  return (
    <AnalyticsContext.Provider value={{ track: analyticsClient.send }}>
      {children}
    </AnalyticsContext.Provider>
  );
}
