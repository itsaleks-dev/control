import { useNavigate } from "react-router-dom";

import { useAppSelector } from "@/app/store/hooks";

import { selectIsCartOpen } from "@/features/cart/model";
import { selectCartCount, selectCartTotal, selectCartItemsDetailed } from "@/features/cart/model";

import { useCartModal, useCartActions } from "@/features/cart/hooks";

export function useCartModalController() {
  const open = useAppSelector(selectIsCartOpen);
  const items = useAppSelector(selectCartItemsDetailed);
  const totalQty = useAppSelector(selectCartCount);
  const totalPrice = useAppSelector(selectCartTotal);

  const navigate = useNavigate();
  const { close } = useCartModal(open);
  const actions = useCartActions();

  const checkout = () => {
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
