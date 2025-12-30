import type { CartItem } from "@/entities/cart";

import type { CartRepository } from "@/features/cart/domain";

export async function loadCartUseCase(repository: CartRepository): Promise<CartItem[]> {
  return repository.getCart();
}
