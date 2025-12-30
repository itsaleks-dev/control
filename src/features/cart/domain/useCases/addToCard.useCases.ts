import type { CartItem } from "@/entities/cart";

import type { CartRepository } from "@/features/cart/domain";

export async function addToCartUseCase(
  repository: CartRepository,
  payload: {
    productId: string;
    volumeValue: number;
    qty: number;
  },
): Promise<CartItem[]> {
  const { productId, volumeValue, qty } = payload;

  if (!productId || !Number.isFinite(volumeValue) || qty === 0) {
    return repository.getCart();
  }

  return repository.addToCart(payload);
}
