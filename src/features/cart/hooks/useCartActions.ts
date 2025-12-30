import { useAppDispatch } from "@/app/store/hooks";

import type { CartItem } from "@/entities/cart";

import { addToCart, removeFromCart, clearCart } from "@/features/cart/model";
import { getIncreaseItem, getDecreaseItem } from "@/features/cart/domain/lib";

export function useCartActions() {
  const dispatch = useAppDispatch();

  const increase = (item: CartItem) => dispatch(addToCart(getIncreaseItem(item)));

  const decrease = (item: CartItem) => {
    const decreased = getDecreaseItem(item);
    return decreased ? dispatch(addToCart(decreased)) : dispatch(removeFromCart(item));
  };

  const remove = (item: CartItem) => dispatch(removeFromCart(item));
  const clear = () => dispatch(clearCart());

  return { increase, decrease, remove, clear };
}
