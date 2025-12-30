import type { RouteObject } from "react-router-dom";

import { publicRoutes } from "./routes.public";
import { privateRoutes } from "./routes.private";
import { adminRoutes } from "./routes.admin";

export const appRoutes: {
  public: RouteObject[];
  private: RouteObject[];
  admin: RouteObject[];
} = {
  public: publicRoutes,
  private: privateRoutes,
  admin: adminRoutes,
};
