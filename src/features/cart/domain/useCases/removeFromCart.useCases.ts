import type { CartItem } from "@/entities";
import type { CartRepository } from "../types";

export async function removeFromCartUseCase(
  repository: CartRepository,
  payload: {
    productId: string;
    volumeValue: number;
  },
): Promise<CartItem[]> {
  const { productId, volumeValue } = payload;

  if (!productId || !Number.isFinite(volumeValue)) {
    return repository.getCart();
  }

  return repository.removeFromCart(payload);
}
