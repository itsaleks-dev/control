import type { Coupon } from "@/entities/discount/discount.types";

export const mockCoupons: Coupon[] = [
  { code: "WELCOME10", type: "percent", value: 10 },
  { code: "SALE200", type: "fixed", value: 200, minOrderTotal: 1000 },
  { code: "FREESHIP", type: "free_shipping" },
];
