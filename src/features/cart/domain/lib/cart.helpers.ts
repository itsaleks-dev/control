import type { CartItem } from "@/entities";

export const getIncreaseItem = (item: CartItem): CartItem => ({
  ...item,
  qty: 1,
});

export const getDecreaseItem = (item: CartItem): CartItem | null =>
  item.qty === 1 ? null : { ...item, qty: -1 };
