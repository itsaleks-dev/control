import * as S from "./Navigation.styled";
import { NAVIGATION_TEXT as T } from "./Navigation.text";

export function HeaderNav() {
  return (
    <S.Nav>
      <S.NavItem data-has-arrow href="/catalog">
        {T.CATALOG}
      </S.NavItem>
      <S.NavItem data-has-arrow href="/catalog?need=repair">
        {T.NEEDS}
      </S.NavItem>
      <S.NavItem data-has-arrow href="/catalog?type=hair">
        {T.HAIR_TYPE}
      </S.NavItem>
      <S.NavItem href="/page/about">{T.ABOUT}</S.NavItem>
    </S.Nav>
  );
}
