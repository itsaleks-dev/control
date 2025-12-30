import type { CartItem } from "@/entities/cart";

export function mergeCarts(a: CartItem[], b: CartItem[]): CartItem[] {
  const map = new Map<string, CartItem>();

  [...a, ...b].forEach((i) => {
    const key = `${i.productId}:${i.volumeValue}`;
    const existing = map.get(key);
    if (existing) existing.qty += i.qty;
    else map.set(key, { ...i });
  });

  return [...map.values()].filter((i) => i.qty > 0);
}
