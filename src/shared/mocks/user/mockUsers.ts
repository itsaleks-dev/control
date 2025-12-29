import { mockUser } from "./user.mock";
import { USER_ROLES } from "@/entities/user";

export const mockUsers = [
  mockUser({
    id: "guest",
    name: "Гість",
    role: USER_ROLES.GUEST,
    email: undefined,
    avatar: undefined,
  }),

  mockUser({
    name: "Admin",
    email: "admin@newsha.demo",
    role: USER_ROLES.ADMIN,
  }),

  mockUser({
    name: "Olena",
    email: "olena@newsha.demo",
  }),

  mockUser({
    name: "Dmytro",
    email: "dmytro@newsha.demo",
  }),
];
