import type { CartItem } from "@/entities";
import type { CartRepository } from "../types";

export async function loadCartUseCase(repository: CartRepository): Promise<CartItem[]> {
  return repository.getCart();
}
