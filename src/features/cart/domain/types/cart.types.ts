import type { CartItem as SharedCartItem } from "@/entities";
import type { User } from "@/entities";

export type CartItem = SharedCartItem;

export type AddToCartPayload = {
  productId: string;
  volumeValue: number;
  qty: number;
};

export type RemoveFromCartPayload = {
  productId: string;
  volumeValue: number;
};

export interface CartRepository {
  getCart(): Promise<CartItem[]>;

  addToCart(payload: AddToCartPayload): Promise<CartItem[]>;

  removeFromCart(payload: RemoveFromCartPayload): Promise<CartItem[]>;

  clearCart(): Promise<CartItem[]>;
}

export type { User };
