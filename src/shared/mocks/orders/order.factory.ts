import type { CartItem } from "@/entities";
import type { Order, OrderItem, DeliveryInfo } from "@/entities/order";
import { ORDER_STATUS, DELIVERY_METHOD } from "@/entities/order";

import { mockProductsApi } from "@/shared/mocks/products/product.mock.api";
import { mockCouponApi } from "@/shared/mocks/discount/coupon.mock.api";
import { calculateOrderPrice } from "@/features/pricing/pricing.engine";

let orderCounter = 1001;

function toOrderItem(item: CartItem): OrderItem {
  const product = mockProductsApi.getById(item.productId);
  if (!product) throw new Error("Product not found");

  const volume = product.volumes?.find((v) => v.value === item.volumeValue);
  if (!volume) throw new Error("Volume not found");

  return {
    productId: item.productId,
    name: product.name,
    price: volume.price,
    quantity: item.qty,
  };
}

function createMockDelivery(): DeliveryInfo {
  return {
    method: DELIVERY_METHOD.Warehouse,
    firstName: "Demo",
    lastName: "User",
    phone: "+380000000000",
    city: "Kyiv",
    warehouse: "Warehouse 1",
  };
}

export function createOrder(userId: string, cart: CartItem[], couponCode?: string): Order {
  const items = cart.map(toOrderItem);

  const coupon = couponCode ? mockCouponApi.validate(couponCode) : null;
  const pricing = calculateOrderPrice(cart, coupon || undefined);

  if (coupon) mockCouponApi.markUsed(coupon);

  const now = new Date().toISOString();

  return {
    id: `ORD-${orderCounter++}`,
    userId,
    items,
    total: pricing.total,
    status: ORDER_STATUS.Pending,
    createdAt: now,
    updatedAt: now,
    delivery: createMockDelivery(),
    ...(coupon && {
      couponCode: coupon.code,
      discount: pricing.discount,
    }),
  };
}
