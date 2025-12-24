import { Button } from "./SearchButton.styled";

export function SearchButton() {
  return (
    <Button aria-label="Пошук">
      <img src="/icons/search.svg" alt="" />
    </Button>
  );
}
