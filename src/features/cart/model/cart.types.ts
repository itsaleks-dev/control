import type { CartItem } from "@/entities/cart";
import { ProductPreview, ProductVolumeOption } from "@/entities/products";

export type CartItemDetailed = {
  item: CartItem;
  product?: ProductPreview;
  volume?: ProductVolumeOption;
  unitPrice: number;
  totalPrice: number;
};
