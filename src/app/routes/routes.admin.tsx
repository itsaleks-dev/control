import type { RouteObject } from "react-router-dom";
import { AdminPage } from "@/pages";

export const adminRoutes: RouteObject[] = [{ path: "admin", element: <AdminPage /> }];
