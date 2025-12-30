import type { OrderItem } from "@/entities/order";
import type { CartItem } from "@/entities/cart";

import { mockProductsApi } from "@/shared/mocks/products";

export function orderItemToCartItem(item: OrderItem): CartItem {
  const product = mockProductsApi.getById(item.productId);
  const volume = product?.volumes?.[0];

  return {
    productId: item.productId,
    volumeValue: volume?.value ?? 0,
    qty: item.quantity,
  };
}
