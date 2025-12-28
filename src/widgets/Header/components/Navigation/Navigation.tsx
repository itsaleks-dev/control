import { NAVIGATION_TEXT as T } from "./Navigation.text";

import * as S from "./Navigation.styled";

export function HeaderNav() {
  return (
    <S.Nav>
      <S.NavItem href="/catalog">{T.CATALOG}</S.NavItem>
      <S.NavItem href="/catalog?need=repair">{T.NEEDS}</S.NavItem>
      <S.NavItem href="/catalog?type=hair">{T.HAIR_TYPE}</S.NavItem>
      <S.NavItem href="/page/about">{T.ABOUT}</S.NavItem>
    </S.Nav>
  );
}
