import { CartApiAdapter } from "@/features/cart/infrastructure";
import {
  loadCartUseCase,
  addToCartUseCase,
  removeFromCartUseCase,
  clearCartUseCase,
} from "@/features/cart/domain";
import type { AddToCartPayload, RemoveFromCartPayload } from "@/features/cart/domain";

export function createCartService() {
  const repository = new CartApiAdapter();

  return {
    fetchCart: () => loadCartUseCase(repository),
    addToCart: (payload: AddToCartPayload) => addToCartUseCase(repository, payload),
    removeFromCart: (payload: RemoveFromCartPayload) => removeFromCartUseCase(repository, payload),
    clearCart: () => clearCartUseCase(repository),
  };
}
