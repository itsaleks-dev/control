import { useAppDispatch } from "@/app/store/hooks";

import { toggleBurger } from "@/features/burger/model";

import { Button } from "./BurgerButton.styled";

export function BurgerButton() {
  const dispatch = useAppDispatch();

  return (
    <Button aria-label="Меню" onClick={() => dispatch(toggleBurger())}>
      <img src="/icons/hamburger.svg" alt="" />
    </Button>
  );
}
