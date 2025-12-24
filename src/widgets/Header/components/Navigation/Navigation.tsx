import * as S from "./Navigation.styled";

export function HeaderNav() {
  return (
    <S.Nav>
      <a href="/catalog">Каталог</a>
      <a href="/catalog?need=repair">Потреби</a>
      <a href="/catalog?type=hair">Тип волосся</a>
      <a href="/page/about">Про бренд</a>
      <a href="/page/cooperation">Співробітництво</a>
    </S.Nav>
  );
}
