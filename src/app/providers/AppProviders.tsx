import type { ReactNode } from "react";

import { ReduxProvider } from "./ReduxProvider";
import { ThemeProvider } from "./ThemeProvider";
import { RouterProvider } from "./RouterProvider";
import { AnalyticsProvider } from "./AnalyticsProvider/AnalyticsProvider";
import { ErrorMonitoringProvider } from "./ErrorMonitoringProvider/ErrorMonitoringProvider";
import { PageViewTracker } from "./AnalyticsProvider/PageViewTracker";

import { GlobalStyles } from "@/shared/styles/GlobalStyles";
import { ErrorBoundary, ErrorFallback } from "@/shared/ui/ErrorBoundary";

interface Props {
  children: ReactNode;
}

export function AppProviders({ children }: Props) {
  return (
    <ReduxProvider>
      <ThemeProvider>
        <AnalyticsProvider>
          <ErrorMonitoringProvider>
            <GlobalStyles />
            <ErrorBoundary fallback={<ErrorFallback />}>
              <RouterProvider>
                <PageViewTracker />
                {children}
              </RouterProvider>
            </ErrorBoundary>
          </ErrorMonitoringProvider>
        </AnalyticsProvider>
      </ThemeProvider>
    </ReduxProvider>
  );
}
