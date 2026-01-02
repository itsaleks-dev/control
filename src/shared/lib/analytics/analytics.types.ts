export type AnalyticsEvent =
  | { type: "page_view"; path: string }
  | { type: "view_product"; productId: string; name: string; price: number }
  | { type: "add_to_cart"; productId: string; price: number; qty: number }
  | { type: "search"; query: string }
  | {
      type: "begin_checkout";
      items: { productId: string; qty: number; price: number }[];
      totalQty: number;
      totalPrice: number;
    }
  | { type: "purchase"; orderId: string; total: number }
  | { type: "error"; error: unknown };
