import type { CartItem } from "@/entities";
import { ProductPreview, ProductVolumeOption } from "@/entities";

export type CartItemDetailed = {
  item: CartItem;
  product?: ProductPreview;
  volume?: ProductVolumeOption;
  unitPrice: number;
  totalPrice: number;
};
