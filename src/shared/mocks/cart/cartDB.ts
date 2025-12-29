import type { CartItem } from "@/entities";

export type CartDB = Record<string, CartItem[]>;

export const cartDB: CartDB = {
  guest: [],
};
