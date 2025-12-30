export { AppBootstrap } from "./bootstrap";
export { initializeApp } from "./bootstrap";

export { AppRouter } from "./routes";
export { ROUTES } from "./config/routes";
export { ScrollManager } from "./routing";
export { AdminRoute, PrivateRoute, RoleRoute } from "./routing/guards";

export { AppLayout } from "./layouts";

export { AppProviders } from "./providers";
export { ReduxProvider } from "./providers/ReduxProvider";
export { RouterProvider } from "./providers/RouterProvider";
export { ThemeProvider } from "./providers/ThemeProvider";
export { AnalyticsProvider, PageViewTracker, useAnalytics } from "./providers/AnalyticsProvider";
export { ErrorMonitoringProvider } from "./providers/ErrorMonitoringProvider";

export { appRoutes } from "./routes";
export { publicRoutes } from "./routes/routes.public";
export { privateRoutes } from "./routes/routes.private";
export { adminRoutes } from "./routes/routes.admin";

export { appServices } from "./services";
export { createAuthService } from "./services/auth.service";
export { createCartService } from "./services/cart.service";
export { createSearchService } from "./services/search.service";

export { store } from "./store";
export type { RootState, AppDispatch } from "./store";
export { rootReducer } from "./store/rootReducer";
export { useAppDispatch, useAppSelector } from "./store/hooks";
