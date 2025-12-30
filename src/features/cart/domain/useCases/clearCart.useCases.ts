import type { CartItem } from "@/entities/cart";

import type { CartRepository } from "@/features/cart/domain";

export async function clearCartUseCase(repository: CartRepository): Promise<CartItem[]> {
  return repository.clearCart();
}
