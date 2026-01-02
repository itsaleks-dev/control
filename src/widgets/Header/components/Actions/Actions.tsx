import { SearchButton } from "./SearchButton";
import { CartButton } from "./CartButton";

import { UserStatusButton } from "./UserStatusButton";

import * as S from "./Actions.styled";

export function Actions() {
  return (
    <S.Root>
      <SearchButton />
      <CartButton />
      <UserStatusButton />
    </S.Root>
  );
}
