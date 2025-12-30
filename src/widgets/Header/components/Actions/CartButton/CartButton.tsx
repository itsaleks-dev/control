import { useAppDispatch } from "@/app/store/hooks";

import { openCart } from "@/features/cart/model";

import { Button } from "./CartButton.styled";

export function CartButton() {
  const dispatch = useAppDispatch();

  return (
    <Button aria-label="Кошик" onClick={() => dispatch(openCart())}>
      <img src="/icons/shopping-bag.svg" alt="" />
    </Button>
  );
}
