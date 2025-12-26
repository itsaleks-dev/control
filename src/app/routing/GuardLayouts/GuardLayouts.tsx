import { Outlet } from "react-router-dom";
import { RoleGuard } from "../RoleGuard/RoleGuard";
import { USER_ROLES } from "@/entities";

export const UserGuardLayout = () => (
  <RoleGuard allow={[USER_ROLES.USER]}>
    <Outlet />
  </RoleGuard>
);

export const AdminGuardLayout = () => (
  <RoleGuard allow={[USER_ROLES.ADMIN]}>
    <Outlet />
  </RoleGuard>
);
