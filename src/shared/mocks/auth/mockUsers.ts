import type { User } from "@/entities/user";
import { USER_ROLES } from "@/entities/user";

export const mockUsers: User[] = [
  {
    id: "u1",
    name: "Demo User",
    email: "demo@newsha.com",
    role: USER_ROLES.USER,
    cart: [],
    wishlist: [],
  },
  {
    id: "admin",
    name: "Admin",
    email: "admin@newsha.com",
    role: USER_ROLES.ADMIN,
    cart: [],
    wishlist: [],
  },
];
