export type DiscountType = "percent" | "fixed" | "free_shipping" | "category" | "product";

export type Coupon = {
  code: string;
  type: DiscountType;
  value?: number;
  productIds?: string[];
  categoryIds?: string[];
  minOrderTotal?: number;
  maxUses?: number;
  used?: number;
  expiresAt?: string;
};
