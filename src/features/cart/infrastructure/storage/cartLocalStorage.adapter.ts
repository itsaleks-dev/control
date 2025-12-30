import type { CartItem } from "@/entities/cart";

import { loadCartFromLS, saveCartToLS } from "./cartLocalStorage.helpers";

export class CartLocalStorageAdapter {
  async getCart(): Promise<CartItem[]> {
    return loadCartFromLS();
  }

  async addToCart(payload: {
    productId: string;
    volumeValue: number;
    qty: number;
  }): Promise<CartItem[]> {
    const cart = loadCartFromLS();

    const existing = cart.find(
      (i) => i.productId === payload.productId && i.volumeValue === payload.volumeValue,
    );

    if (existing) {
      existing.qty += payload.qty;
    } else {
      cart.push(payload);
    }

    const cleaned = cart.filter((i) => i.qty > 0);
    saveCartToLS(cleaned);

    return cleaned;
  }

  async removeFromCart(payload: { productId: string; volumeValue: number }): Promise<CartItem[]> {
    const cart = loadCartFromLS().filter(
      (i) => !(i.productId === payload.productId && i.volumeValue === payload.volumeValue),
    );

    saveCartToLS(cart);
    return cart;
  }

  async clearCart(): Promise<CartItem[]> {
    saveCartToLS([]);
    return [];
  }
}
