import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { ROUTES } from "@/app/config/routes";

import { selectIsAuthenticated, selectSessionLoaded } from "@/features/auth/model";
import { openLogin } from "@/features/auth/model";

export function PrivateRoute() {
  const dispatch = useAppDispatch();
  const isAuth = useAppSelector(selectIsAuthenticated);
  const sessionLoaded = useAppSelector(selectSessionLoaded);
  const location = useLocation();

  if (!sessionLoaded) return null;

  if (!isAuth) {
    dispatch(openLogin());
    return <Navigate to={ROUTES.HOME} replace state={{ from: location }} />;
  }

  return <Outlet />;
}
