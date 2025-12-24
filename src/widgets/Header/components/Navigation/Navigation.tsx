import * as S from "./Navigation.styled";
import { NAVIGATION_TEXT as T } from "./Navigation.text";

export function HeaderNav() {
  return (
    <S.Nav>
      <a href="/catalog">{T.CATALOG}</a>
      <a href="/catalog?need=repair">{T.NEEDS}</a>
      <a href="/catalog?type=hair">{T.HAIR_TYPE}</a>
      <a href="/page/about">{T.ABOUT}</a>
    </S.Nav>
  );
}
