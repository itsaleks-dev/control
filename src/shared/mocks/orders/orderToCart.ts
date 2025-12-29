// shared/mocks/orders/orderToCart.ts
import type { OrderItem } from "@/entities/order";
import type { CartItem } from "@/entities";
import { mockProductsApi } from "@/shared/mocks/products/product.mock.api";
export function orderItemToCartItem(item: OrderItem): CartItem {
  const product = mockProductsApi.getById(item.productId);
  const volume = product?.volumes?.[0];

  return {
    productId: item.productId,
    volumeValue: volume?.value ?? 0,
    qty: item.quantity,
  };
}
