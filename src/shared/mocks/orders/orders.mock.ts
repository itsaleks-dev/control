// shared/mocks/orders/mockOrdersApi.ts
import type { CartItem } from "@/entities";
import { ordersDB } from "./ordersDB";
import { createOrder } from "./order.factory";
import { mockCartApi } from "@/shared/mocks/cart/cart.mock";
import { orderItemToCartItem } from "./orderToCart";

const delay = (ms = 500) => new Promise((r) => setTimeout(r, ms));

const ensure = (userId: string) => {
  if (!ordersDB[userId]) ordersDB[userId] = [];
  return ordersDB[userId];
};

export const mockOrdersApi = {
  async create(userId: string, cart: CartItem[]) {
    await delay();
    const order = createOrder(userId, cart);
    ensure(userId).unshift(order);
    await mockCartApi.clear(userId);
    return order;
  },

  async getUserOrders(userId: string) {
    await delay();
    return ensure(userId);
  },

  async getAllOrders() {
    await delay();
    return Object.values(ordersDB).flat();
  },

  async repeatOrder(userId: string, orderId: string) {
    const order = ensure(userId).find((o) => o.id === orderId);
    if (!order) throw new Error("Order not found");

    for (const item of order.items) {
      await mockCartApi.add(userId, orderItemToCartItem(item));
    }

    return mockCartApi.get(userId);
  },
};
