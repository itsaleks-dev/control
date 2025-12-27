import { AnalyticsEvent } from "./analytics.types";

export const analyticsClient = {
  send(event: AnalyticsEvent) {
    console.log("ANALYTICS:", event);
  },
};
