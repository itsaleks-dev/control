import { Navigate, Outlet } from "react-router-dom";

import { useAppSelector } from "@/app/store/hooks";
import { ROUTES } from "@/app/config/routes";

import { selectUserRole } from "@/features/auth/model";
import { USER_ROLES } from "@/entities/user";

export function AdminRoute() {
  const role = useAppSelector(selectUserRole);

  if (role !== USER_ROLES.ADMIN) {
    return <Navigate to={ROUTES.HOME} replace />;
  }

  return <Outlet />;
}
