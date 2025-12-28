import { Button } from "./CartButton.styled";

export function CartButton() {
  return (
    <Button aria-label="Кошик">
      <img src="/icons/shopping-bag.svg" alt="" />
    </Button>
  );
}
