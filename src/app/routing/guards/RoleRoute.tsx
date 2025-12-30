import { Navigate, Outlet } from "react-router-dom";

import { useAppSelector } from "@/app/store/hooks";
import { ROUTES } from "@/app/config/routes";

import { selectUserRole } from "@/features/auth/model";

import type { UserRole } from "@/entities/user";

export function RoleRoute({ allow }: { allow: readonly UserRole[] }) {
  const role = useAppSelector(selectUserRole);
  if (!allow.includes(role)) return <Navigate to={ROUTES.HOME} replace />;
  return <Outlet />;
}
