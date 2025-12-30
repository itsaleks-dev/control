import { RoleRoute } from "./RoleRoute";

import { USER_ROLES } from "@/entities/user";

export const AdminRoute = () => <RoleRoute allow={[USER_ROLES.ADMIN]} />;
