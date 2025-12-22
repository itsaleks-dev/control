export const ORDER_STATUS = {
  Pending: "pending",
  Paid: "paid",
  Shipped: "shipped",
  Completed: "completed",
  Cancelled: "cancelled",
} as const;

export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];

export const DELIVERY_METHOD = {
  Warehouse: "warehouse",
  Postomat: "postomat",
  Courier: "courier",
} as const;

export type DeliveryMethod = (typeof DELIVERY_METHOD)[keyof typeof DELIVERY_METHOD];

export type OrderItem = {
  readonly productId: string;
  readonly name: string;
  readonly price: number;
  readonly quantity: number;
};

export type OrderItemWithTotal = OrderItem & {
  readonly total: number;
};

export type RecipientBase = {
  firstName: string;
  lastName: string;
  middleName?: string;
  phone: string;
};

export type WarehouseDelivery = RecipientBase & {
  method: typeof DELIVERY_METHOD.Warehouse;
  city: string;
  warehouse: string;
};

export type PostomatDelivery = RecipientBase & {
  method: typeof DELIVERY_METHOD.Postomat;
  city: string;
  postomat: string;
  address: string;
};

export type CourierDelivery = RecipientBase & {
  method: typeof DELIVERY_METHOD.Courier;
  city: string;
  address: string;
};

export type DeliveryInfo = WarehouseDelivery | PostomatDelivery | CourierDelivery;

export type OrderId = string;
export type UserId = string | "guest";

export type Order = {
  readonly id: OrderId;
  readonly userId: UserId;
  readonly items: readonly OrderItem[];
  readonly total: number;
  readonly status: OrderStatus;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly delivery: DeliveryInfo;
  readonly comment?: string;
};
