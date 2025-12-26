import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const AdminPage = lazy(() => import("@/pages/AdminPage"));

export const adminRoutes: RouteObject[] = [{ path: "admin", element: <AdminPage /> }];
