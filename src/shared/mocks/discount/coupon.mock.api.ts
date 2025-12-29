import { mockCoupons } from "./coupons.mock";
import type { Coupon } from "@/entities/discount/discount.types";

export const mockCouponApi = {
  validate(code: string): Coupon | null {
    const c = mockCoupons.find((x) => x.code === code.toUpperCase());
    if (!c) return null;

    if (c.expiresAt && new Date(c.expiresAt) < new Date()) return null;
    if (c.maxUses && (c.used ?? 0) >= c.maxUses) return null;

    return c;
  },

  markUsed(coupon: Coupon) {
    coupon.used = (coupon.used ?? 0) + 1;
  },
};
