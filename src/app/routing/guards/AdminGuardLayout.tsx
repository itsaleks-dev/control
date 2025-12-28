import { Outlet } from "react-router-dom";
import { RoleGuard } from "../RoleGuard/RoleGuard";
import { USER_ROLES } from "@/entities";

export const AdminGuardLayout = () => (
  <RoleGuard allow={[USER_ROLES.ADMIN]}>
    <Outlet />
  </RoleGuard>
);
