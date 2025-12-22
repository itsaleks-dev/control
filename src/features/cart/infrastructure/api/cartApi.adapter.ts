import { getUsersApi } from "@/shared/api";

import type { CartItem, CartRepository } from "@/features/cart/domain";
import { CartLocalStorageAdapter } from "../storage/cartLocalStorage.adapter";

export class CartApiAdapter implements CartRepository {
  private ls = new CartLocalStorageAdapter();

  private async getCurrentUser() {
    const api = getUsersApi();
    return api.getCurrentUser();
  }

  async getCart(): Promise<CartItem[]> {
    const user = await this.getCurrentUser();

    if (user.role === "guest") {
      return this.ls.getCart();
    }

    return user.cart;
  }

  async addToCart(payload: {
    productId: string;
    volumeValue: number;
    qty: number;
  }): Promise<CartItem[]> {
    const user = await this.getCurrentUser();
    const api = getUsersApi();

    if (user.role === "guest") {
      return this.ls.addToCart(payload);
    }

    return api.addToCart(payload);
  }

  async removeFromCart(payload: { productId: string; volumeValue: number }): Promise<CartItem[]> {
    const user = await this.getCurrentUser();
    const api = getUsersApi();

    if (user.role === "guest") {
      return this.ls.removeFromCart(payload);
    }

    return api.removeFromCart(payload);
  }

  async clearCart(): Promise<CartItem[]> {
    const user = await this.getCurrentUser();
    const api = getUsersApi();

    if (user.role === "guest") {
      return this.ls.clearCart();
    }

    return api.clearCart();
  }
}
