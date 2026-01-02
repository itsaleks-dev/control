import { useNavigate } from "react-router-dom";

import { useAppSelector } from "@/app/store/hooks";
import {
  selectIsCartOpen,
  selectCartCount,
  selectCartTotal,
  selectCartItemsDetailed,
} from "@/features/cart/model";
import { useCartModal, useCartActions } from "@/features/cart/hooks";

import { analyticsApi } from "@/shared/lib/analytics/analytics.api";

export function useCartModalController() {
  const open = useAppSelector(selectIsCartOpen);
  const items = useAppSelector(selectCartItemsDetailed);
  const totalQty = useAppSelector(selectCartCount);
  const totalPrice = useAppSelector(selectCartTotal);

  const navigate = useNavigate();
  const { close } = useCartModal(open);
  const actions = useCartActions();

  const checkout = () => {
    analyticsApi.beginCheckout(
      items
        .filter((i) => i.product)
        .map((i) => ({
          productId: i.product!.id,
          qty: i.item.qty,
          price: i.unitPrice,
        })),
      totalQty,
      totalPrice,
    );

    close();
    navigate("/checkout");
  };

  return {
    open,
    items,
    totalQty,
    totalPrice,
    checkout,
    close,
    ...actions,
  };
}
