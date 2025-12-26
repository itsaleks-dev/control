import { publicRoutes } from "./routes.public";
import { privateRoutes } from "./routes.private";
import { adminRoutes } from "./routes.admin";

export const appRoutes = {
  public: publicRoutes,
  private: privateRoutes,
  admin: adminRoutes,
};
