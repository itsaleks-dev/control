import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useAnalytics } from "./AnalyticsContext";
import { firePageViewOnce } from "@/shared/lib/analytics/pageViewGuard";

export function PageViewTracker() {
  const { pathname } = useLocation();
  const analytics = useAnalytics();

  useEffect(() => {
    firePageViewOnce(pathname, () => {
      analytics.track({ type: "page_view", path: pathname });
    });
  }, [pathname]);

  return null;
}
