import type { CartItem } from "@/entities/cart";

import { cartDB } from "./cartDB";
import { mergeCarts } from "./cart.helpers";

const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms));

const ensure = (userId: string): CartItem[] => {
  if (!cartDB[userId]) cartDB[userId] = [];
  return cartDB[userId];
};

export const mockCartApi = {
  async get(userId: string): Promise<CartItem[]> {
    await delay();
    return ensure(userId);
  },

  async add(userId: string, item: CartItem): Promise<CartItem[]> {
    await delay();
    const current = ensure(userId);
    cartDB[userId] = mergeCarts(current, [item]);
    return cartDB[userId];
  },

  async remove(userId: string, productId: string, volumeValue: number): Promise<CartItem[]> {
    await delay();
    cartDB[userId] = ensure(userId).filter(
      (i) => !(i.productId === productId && i.volumeValue === volumeValue),
    );
    return cartDB[userId];
  },

  async clear(userId: string): Promise<CartItem[]> {
    await delay();
    cartDB[userId] = [];
    return [];
  },

  async mergeGuestToUser(guestId: string, userId: string) {
    cartDB[userId] = mergeCarts(ensure(guestId), ensure(userId));
    cartDB[guestId] = [];
  },
};
