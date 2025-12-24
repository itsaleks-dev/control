import * as S from "./Actions.styled";
import { SearchButton } from "./SearchButton";
import { CartButton } from "./CartButton";
import { UserStatusButton } from "./UserStatusButton";

export function Actions() {
  return (
    <S.Root>
      <SearchButton />
      <CartButton />
      <UserStatusButton />
    </S.Root>
  );
}
