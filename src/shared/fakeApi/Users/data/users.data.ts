import { USER_ROLES, type User } from "@/entities/user";

export const DEFAULT_USERS: User[] = [
  {
    id: "guest",
    name: "Guest",
    email: "guest@example.com",
    role: USER_ROLES.GUEST,
    cart: [],
    wishlist: [],
  },
  {
    id: "user",
    name: "User",
    email: "user@example.com",
    role: USER_ROLES.USER,
    cart: [],
    wishlist: [],
  },
  {
    id: "admin",
    name: "Admin",
    email: "admin@example.com",
    role: USER_ROLES.ADMIN,
    cart: [],
    wishlist: [],
  },
];
