export type AnalyticsEvent =
  | { type: "page_view"; path: string }
  | { type: "add_to_cart"; productId: string; price: number; qty: number }
  | { type: "search"; query: string }
  | { type: "purchase"; orderId: string; total: number }
  | { type: "error"; error: unknown };
