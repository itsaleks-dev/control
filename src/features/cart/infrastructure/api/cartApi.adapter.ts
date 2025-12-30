import type { CartItem, CartRepository } from "@/features/cart/domain";

import { getUsersApi } from "@/shared/fakeApi";
import { mockCartApi } from "@/shared/mocks/cart";

export class CartApiAdapter implements CartRepository {
  private async getUserId(): Promise<string> {
    const api = getUsersApi();
    const user = await api.getCurrentUser();
    return user.id;
  }

  async getCart(): Promise<CartItem[]> {
    const userId = await this.getUserId();
    return mockCartApi.get(userId);
  }

  async addToCart(payload: {
    productId: string;
    volumeValue: number;
    qty: number;
  }): Promise<CartItem[]> {
    const userId = await this.getUserId();
    return mockCartApi.add(userId, payload);
  }

  async removeFromCart(payload: { productId: string; volumeValue: number }): Promise<CartItem[]> {
    const userId = await this.getUserId();
    return mockCartApi.remove(userId, payload.productId, payload.volumeValue);
  }

  async clearCart(): Promise<CartItem[]> {
    const userId = await this.getUserId();
    return mockCartApi.clear(userId);
  }
}
