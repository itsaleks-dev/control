import { useAppDispatch } from "@/app/store/hooks";

import { openMegaMenu, closeMegaMenu } from "@/features/navigation/model";

import { NAVIGATION_TEXT as T } from "./Navigation.text";

import * as S from "./Navigation.styled";

export function HeaderNav() {
  const dispatch = useAppDispatch();

  return (
    <S.Nav>
      <S.NavItem onMouseEnter={() => dispatch(openMegaMenu("catalog"))}>{T.CATALOG}</S.NavItem>

      <S.NavItem onMouseEnter={() => dispatch(openMegaMenu("needs"))}>{T.NEEDS}</S.NavItem>

      <S.NavItem onMouseEnter={() => dispatch(openMegaMenu("condition"))}>{T.HAIR_TYPE}</S.NavItem>

      <S.NavItem as="a" href="/page/about" onMouseEnter={() => dispatch(closeMegaMenu())}>
        {T.ABOUT}
      </S.NavItem>
    </S.Nav>
  );
}
