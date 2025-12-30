import { CartApiAdapter } from "@/features/cart/infrastructure";
import {
  loadCartUseCase,
  addToCartUseCase,
  removeFromCartUseCase,
  clearCartUseCase,
} from "@/features/cart/domain";

import type { CartItem } from "@/entities/cart";

export function createCartService() {
  const repository = new CartApiAdapter();

  return {
    fetchCart(): Promise<CartItem[]> {
      return loadCartUseCase(repository);
    },

    addToCart(payload: {
      productId: string;
      volumeValue: number;
      qty: number;
    }): Promise<CartItem[]> {
      return addToCartUseCase(repository, payload);
    },

    removeFromCart(payload: { productId: string; volumeValue: number }): Promise<CartItem[]> {
      return removeFromCartUseCase(repository, payload);
    },

    clearCart(): Promise<CartItem[]> {
      return clearCartUseCase(repository);
    },
  };
}
