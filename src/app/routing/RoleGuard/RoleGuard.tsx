import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import { selectUserRole, selectSessionLoaded } from "@/features/auth/model/auth.selectors";
import type { UserRole } from "@/entities";

type Props = {
  allow: readonly UserRole[];
  children: ReactNode;
};

export function RoleGuard({ allow, children }: Props) {
  const role = useSelector(selectUserRole);
  const sessionLoaded = useSelector(selectSessionLoaded);

  if (!sessionLoaded) return null;

  if (!allow.includes(role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}
