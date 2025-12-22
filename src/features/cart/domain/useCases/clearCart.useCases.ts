import type { CartItem } from "@/entities";
import type { CartRepository } from "../types";

export async function clearCartUseCase(repository: CartRepository): Promise<CartItem[]> {
  return repository.clearCart();
}
