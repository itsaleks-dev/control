import { Button } from "./BurgerButton.styled";

export function BurgerButton() {
  return (
    <Button aria-label="Кошик">
      <img src="/icons/hamburger.svg" alt="" />
    </Button>
  );
}
