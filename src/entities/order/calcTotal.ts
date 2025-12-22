import type { OrderItem } from "./order.types";

export function calcTotal(items: readonly OrderItem[]): number {
  return items.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);
}
