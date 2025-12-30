export type { LoginDTO, RegisterDTO } from "./application";
export type { AuthSession } from "./domain";

export { authReducer, authUIReducer, restoreSession, login, register, logout } from "./model";

export {
  selectAuthUser,
  selectIsAuthenticated,
  selectUserRole,
  selectIsAdmin,
  selectSessionLoaded,
  selectWishlist,
  toggleWishlist,
} from "./model";

export {
  useAuthModal,
  useLoginForm,
  useRegisterForm,
  usePermissions,
  useRedirectAfterLogin,
} from "./hooks";

export { AuthModal } from "./ui";
export { LoginForm } from "./ui";
export { RegisterForm } from "./ui";
export { AdminRoute } from "./ui";
