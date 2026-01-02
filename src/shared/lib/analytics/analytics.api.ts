import type { Order } from "@/entities/order";
import type { Product, ProductPreview } from "@/entities/products";

import { analyticsClient } from "./analytics.client";
import { firePageViewOnce } from "./pageViewGuard";
import { fireSearchOnce } from "./searchGuards";
import { fireOnceByKey } from "./eventOnceGuard";

export type CheckoutAnalyticsItem = {
  productId: string;
  qty: number;
  price: number;
};

export const analyticsApi = {
  pageView(path: string) {
    firePageViewOnce(path, () => {
      analyticsClient.send({ type: "page_view", path });
    });
  },

  search(query: string) {
    fireSearchOnce(query, () => {
      analyticsClient.send({ type: "search", query });
    });
  },

  addToCart(product: ProductPreview, qty: number) {
    analyticsClient.send({
      type: "add_to_cart",
      productId: product.id,
      price: product.price,
      qty,
    });
  },

  viewProduct(product: Product) {
    fireOnceByKey(`view_${product.id}`, () => {
      const price = product.basePrice ?? product.volumes?.[0]?.price ?? 0;

      analyticsClient.send({
        type: "view_product",
        productId: product.id,
        name: product.name,
        price,
      });
    });
  },

  beginCheckout(items: CheckoutAnalyticsItem[], totalQty: number, totalPrice: number) {
    fireOnceByKey(`checkout_${totalQty}_${totalPrice}`, () => {
      analyticsClient.send({
        type: "begin_checkout",
        items,
        totalQty,
        totalPrice,
      });
    });
  },

  purchase(order: Order) {
    fireOnceByKey(`purchase_${order.id}`, () => {
      analyticsClient.send({
        type: "purchase",
        orderId: order.id,
        total: order.total,
      });
    });
  },

  error(error: unknown) {
    analyticsClient.send({ type: "error", error });
  },
};
