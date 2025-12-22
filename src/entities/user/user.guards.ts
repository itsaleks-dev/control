import { USER_ROLES } from "./user.types";
import type { User } from "./user.types";

import { USER_GUARD_MESSAGES } from "./user.guards.messages";

export function ensureAdmin(user: User): void {
  if (user.role !== USER_ROLES.ADMIN) {
    throw new Error(USER_GUARD_MESSAGES.ADMIN_ONLY);
  }
}

export function ensureLogged(
  user: User,
  message: string = USER_GUARD_MESSAGES.LOGIN_REQUIRED,
): void {
  if (!user || user.role === USER_ROLES.GUEST) {
    throw new Error(message);
  }
}

export function ensureNotGuest(
  user: User,
  message: string = USER_GUARD_MESSAGES.AUTH_ONLY_ACTION,
): void {
  if (user.role === USER_ROLES.GUEST) {
    throw new Error(message);
  }
}

export function ensureAdminOrOwner(
  user: User,
  ownerId: string,
  message: string = USER_GUARD_MESSAGES.INSUFFICIENT_RIGHTS,
): void {
  if (user.role === USER_ROLES.ADMIN) return;

  if (user.id !== ownerId) {
    throw new Error(message);
  }
}
