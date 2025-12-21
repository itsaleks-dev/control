import type { ReactNode } from 'react';

import { ReduxProvider } from './ReduxProvider';
import { ThemeProvider } from './ThemeProvider';
import { RouterProvider } from './RouterProvider';

import { GlobalStyles } from '@/shared/styles/GlobalStyles';

import { ErrorBoundary, ErrorFallback } from '@/shared/ui/ErrorBoundary';

interface Props {
  children: ReactNode;
}

export function AppProviders({ children }: Props) {
  return (
    <ReduxProvider>
      <ThemeProvider>
        <GlobalStyles />
        <ErrorBoundary fallback={<ErrorFallback />}>
          <RouterProvider>{children}</RouterProvider>
        </ErrorBoundary>
      </ThemeProvider>
    </ReduxProvider>
  );
}
