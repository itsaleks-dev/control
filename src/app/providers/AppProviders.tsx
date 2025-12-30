import type { ReactNode } from "react";

import { ReduxProvider } from "./ReduxProvider";
import { ThemeProvider } from "./ThemeProvider";
import { RouterProvider } from "./RouterProvider";

import { AnalyticsProvider } from "@/app/providers/AnalyticsProvider";
import { ErrorMonitoringProvider } from "@/app/providers/ErrorMonitoringProvider";
import { PageViewTracker } from "@/app/providers/AnalyticsProvider";
import { ScrollManager } from "@/app/routing/scrollManager";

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
                <ScrollManager />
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
