import { useRoutes } from "react-router-dom";

import { publicRoutes } from "./routes.public";
import { privateRoutes } from "./routes.private";
import { adminRoutes } from "./routes.admin";

import { AppLayout } from "@/app/layouts/AppLayout";
import { AdminRoute } from "@/app/routing/guards";
import { PrivateRoute } from "@/app/routing/guards/";

export function AppRouter() {
  return useRoutes([
    {
      element: <AppLayout />,
      children: [
        ...publicRoutes,

        { element: <PrivateRoute />, children: privateRoutes },
        { element: <AdminRoute />, children: adminRoutes },
      ],
    },
  ]);
}
