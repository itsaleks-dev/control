import { type Order, type OrderItem, type DeliveryInfo, OrderStatus } from "@/entities/order";
import { ORDER_STATUS } from "@/entities/order";
import type { User } from "@/entities/user";
import { USER_ROLES } from "@/entities/user";
import { ensureAdmin, ensureNotGuest, ensureAdminOrOwner } from "@/entities/user";
import { calcTotal } from "@/entities/order";
import { ORDERS_API_MESSAGES } from "./orders.messages";

import { wait } from "@/shared/lib";

let orders: Order[] = [];

export function __resetOrders(data?: Order[]) {
  orders = data ?? [];
}

export const ordersApi = {
  async createOrder(
    items: OrderItem[],
    delivery: DeliveryInfo,
    user: User,
    comment?: string,
  ): Promise<Order> {
    await wait();
    ensureNotGuest(user, ORDERS_API_MESSAGES.AUTH_REQUIRED);

    if (!items.length) {
      throw new Error(ORDERS_API_MESSAGES.EMPTY_CART);
    }

    const total = calcTotal(items);
    const now = new Date().toISOString();

    const order: Order = {
      id: `o-${Date.now()}`,
      userId: user.id,
      items,
      total,
      status: ORDER_STATUS.Pending,
      createdAt: now,
      updatedAt: now,
      delivery,
      comment,
    };

    orders.push(order);
    return order;
  },

  async getOrdersByUser(user: User): Promise<Order[]> {
    await wait();
    if (user.role === USER_ROLES.ADMIN) {
      return orders;
    }
    return orders.filter((o) => o.userId === user.id);
  },

  async getOrderById(id: string, user: User): Promise<Order | undefined> {
    await wait();
    const order = orders.find((o) => o.id === id);
    if (!order) return undefined;

    ensureAdminOrOwner(user, order.userId, ORDERS_API_MESSAGES.NO_PERMISSION);

    return order;
  },

  async getAllOrders(admin: User): Promise<Order[]> {
    await wait();
    ensureAdmin(admin);
    return orders;
  },

  async updateStatus(id: string, status: OrderStatus, admin: User): Promise<Order> {
    await wait();
    ensureAdmin(admin);

    const index = orders.findIndex((o) => o.id === id);
    if (index === -1) {
      throw new Error(ORDERS_API_MESSAGES.ORDER_NOT_FOUND);
    }

    const updated: Order = {
      ...orders[index],
      status,
      updatedAt: new Date().toISOString(),
    };

    orders[index] = updated;
    return updated;
  },
};
