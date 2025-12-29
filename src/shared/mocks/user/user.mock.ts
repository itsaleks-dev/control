import { USER_ROLES, type User } from "@/entities/user";

let userCounter = 1;

const createId = () => `u-${userCounter++}`;

const avatar = (id: string) => `/images/avatars/${id}.webp`;

export function mockUser(overrides: Partial<User> = {}): User {
  const id = overrides.id ?? createId();
  const name = overrides.name ?? `User ${userCounter}`;

  return {
    id,
    name,
    email: overrides.email ?? `${id}@newsha.demo`,
    avatar: overrides.avatar ?? avatar(id),
    role: overrides.role ?? USER_ROLES.USER,
    cart: overrides.cart ?? [],
    wishlist: overrides.wishlist ?? [],
  };
}
