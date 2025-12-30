import { useAppDispatch } from "@/app/store/hooks";

import { closeCart } from "@/features/cart/model";
import { useEscapeClose } from "@/features/cart/hooks";

export function useCartModal(open: boolean) {
  const dispatch = useAppDispatch();
  const close = () => dispatch(closeCart());

  useEscapeClose(open, close);

  return { close };
}
