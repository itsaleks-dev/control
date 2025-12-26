import { useRoutes } from "react-router-dom";
import { AppLayout } from "@/app/layouts/AppLayout/AppLayout";
import { publicRoutes } from "./routes.public";
import { privateRoutes } from "./routes.private";
import { adminRoutes } from "./routes.admin";
import { UserGuardLayout, AdminGuardLayout } from "../routing/GuardLayouts/GuardLayouts";

export function AppRouter() {
  return useRoutes([
    {
      element: <AppLayout />,
      children: [
        ...publicRoutes,

        {
          element: <UserGuardLayout />,
          children: privateRoutes,
        },

        {
          element: <AdminGuardLayout />,
          children: adminRoutes,
        },
      ],
    },
  ]);
}
