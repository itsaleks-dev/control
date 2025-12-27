import { createContext, useContext } from "react";
import { AnalyticsEvent } from "@/shared/lib/analytics/analytics.types";

export type AnalyticsContextValue = {
  track: (event: AnalyticsEvent) => void;
};

const AnalyticsContext = createContext<AnalyticsContextValue>({
  track: () => {},
});

export function useAnalytics() {
  return useContext(AnalyticsContext);
}

export { AnalyticsContext };
