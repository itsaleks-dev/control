import type { CartItem } from "@/entities";
import type { Coupon } from "@/entities/discount/discount.types";
import { mockProductsApi } from "@/shared/mocks/products/product.mock.api";

export type OrderPricing = {
  subtotal: number;
  discount: number;
  total: number;
};

export function calculateOrderPrice(cart: CartItem[], coupon?: Coupon): OrderPricing {
  let subtotal = 0;

  for (const item of cart) {
    const product = mockProductsApi.getById(item.productId);
    if (!product) continue;

    const volume = product.volumes?.find((v) => v.value === item.volumeValue);
    if (!volume) continue;

    subtotal += volume.price * item.qty;
  }

  let discount = 0;

  if (coupon) {
    if (coupon.minOrderTotal && subtotal < coupon.minOrderTotal) {
      return { subtotal, discount: 0, total: subtotal };
    }

    switch (coupon.type) {
      case "percent":
        discount = Math.round(subtotal * ((coupon.value ?? 0) / 100));
        break;

      case "fixed":
        discount = coupon.value ?? 0;
        break;

      case "product":
        discount = cart.reduce((s, item) => {
          if (!coupon.productIds?.includes(item.productId)) return s;

          const product = mockProductsApi.getById(item.productId);
          const volume = product?.volumes?.find((v) => v.value === item.volumeValue);
          if (!volume) return s;

          return s + volume.price * item.qty * ((coupon.value ?? 0) / 100);
        }, 0);
        break;

      case "category":
        discount = cart.reduce((s, item) => {
          const product = mockProductsApi.getById(item.productId);
          if (!product || !coupon.categoryIds?.includes(product.categoryId)) return s;

          const volume = product.volumes?.find((v) => v.value === item.volumeValue);
          if (!volume) return s;

          return s + volume.price * item.qty * ((coupon.value ?? 0) / 100);
        }, 0);
        break;

      case "free_shipping":
        discount = 0;
        break;
    }
  }

  discount = Math.min(discount, subtotal);

  return {
    subtotal,
    discount,
    total: subtotal - discount,
  };
}
