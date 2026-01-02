import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { firePageViewOnce } from "@/shared/lib/analytics/pageViewGuard";
import { useAnalyticsApi } from "@/shared/lib/analytics/useAnalyticsApi";

export function PageViewTracker() {
  const { pathname } = useLocation();
  const analytics = useAnalyticsApi();

  useEffect(() => {
    firePageViewOnce(pathname, () => {
      analytics.pageView(pathname);
    });
  }, [pathname]);

  return null;
}
