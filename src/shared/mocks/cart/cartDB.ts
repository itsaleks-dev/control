import type { CartItem } from "@/entities/cart";

export type CartDB = Record<string, CartItem[]>;

export const cartDB: CartDB = {
  guest: [],
};
