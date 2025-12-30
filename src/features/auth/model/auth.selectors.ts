import { createSelector } from "@reduxjs/toolkit";

import type { RootState } from "@/app/store";

import { USER_ROLES } from "@/entities/user";

export const selectAuthState = (state: RootState) => state.auth;

export const selectAuthUser = createSelector([selectAuthState], (auth) => auth.user);
export const selectAuthToken = createSelector([selectAuthState], (auth) => auth.token);
export const selectAuthStatus = createSelector([selectAuthState], (auth) => auth.status);
export const selectSessionLoaded = createSelector([selectAuthState], (auth) => auth.sessionLoaded);
export const selectUserRole = createSelector(
  [selectAuthUser],
  (user) => user?.role ?? USER_ROLES.GUEST,
);
export const selectIsAuthenticated = createSelector([selectAuthUser], (user) => Boolean(user));
export const selectIsAdmin = createSelector([selectUserRole], (role) => role === USER_ROLES.ADMIN);
export const selectIsGuestUser = createSelector(
  [selectAuthUser],
  (user) => !user || user.role === USER_ROLES.GUEST,
);

const EMPTY_WISHLIST: string[] = [];

export const selectWishlist = createSelector(
  [selectAuthUser],
  (user) => user?.wishlist ?? EMPTY_WISHLIST,
);
