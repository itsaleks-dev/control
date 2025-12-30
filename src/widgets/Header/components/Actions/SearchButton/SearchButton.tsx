import { useAppDispatch } from "@/app/store/hooks";

import { openSearch } from "@/features/search/model";

import { Button } from "./SearchButton.styled";

export function SearchButton() {
  const dispatch = useAppDispatch();

  return (
    <Button aria-label="Пошук" onClick={() => dispatch(openSearch())}>
      <img src="/icons/search.svg" alt="" />
    </Button>
  );
}
