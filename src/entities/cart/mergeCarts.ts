import type { CartItem } from "./cart.types";

type CartItemKey = `${string}::${number}`;

function makeKey(item: CartItem): CartItemKey {
  return `${item.productId}::${item.volumeValue}`;
}

export function mergeCarts(a: CartItem[], b: CartItem[]): CartItem[] {
  const map = new Map<CartItemKey, CartItem>();

  for (const item of [...a, ...b]) {
    const key = makeKey(item);
    const existing = map.get(key);
    const qty = Math.max(0, item.qty);

    if (existing) {
      existing.qty += qty;
    } else {
      map.set(key, { ...item, qty });
    }
  }

  return Array.from(map.values());
}
