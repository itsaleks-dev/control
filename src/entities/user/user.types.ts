export const USER_ROLES = {
  GUEST: "guest",
  USER: "user",
  ADMIN: "admin",
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

export type CartItem = {
  productId: string;
  volumeValue: number;
  qty: number;
};

export type User = {
  id: string;
  name: string;
  email?: string;
  avatar?: string;
  role: UserRole;
  cart: CartItem[];
  wishlist: string[];
};

export const GUEST_USER: User = {
  id: "guest",
  name: "Гість",
  role: USER_ROLES.GUEST,
  cart: [],
  wishlist: [],
};
