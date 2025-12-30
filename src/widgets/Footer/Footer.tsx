import { PageContainer } from "@/shared/layout/ PageContainer";

import { FOOTER_TEXT as T } from "./Footer.text";

import * as S from "./Footer.styled";

export function Footer() {
  return (
    <S.FooterRoot>
      <PageContainer>
        <S.FooterInner>
          <div>
            <S.FooterLogo>
              <img src="/logo/logo_newsha.svg" alt="Newsha" />
            </S.FooterLogo>
            <S.FooterText>
              {T.SCHEDULE.TITLE}
              <br />
              {T.SCHEDULE.WEEKDAYS}
              <br />
              {T.SCHEDULE.WEEKEND}
              <br />
              {T.SCHEDULE.PHONE_LABEL}
            </S.FooterText>
          </div>

          <div>
            <S.FooterTitle>{T.MENU.TITLE}</S.FooterTitle>
            {T.MENU.LINKS.map((l) => (
              <S.FooterLink key={l.href} href={l.href}>
                {l.label}
              </S.FooterLink>
            ))}
          </div>

          <div>
            <S.FooterTitle>{T.ABOUT.TITLE}</S.FooterTitle>
            {T.ABOUT.LINKS.map((l) => (
              <S.FooterLink key={l.href} href={l.href}>
                {l.label}
              </S.FooterLink>
            ))}
          </div>

          <div>
            <S.FooterTitle>{T.TERMS.TITLE}</S.FooterTitle>
            {T.TERMS.LINKS.map((l) => (
              <S.FooterLink key={l.href} href={l.href}>
                {l.label}
              </S.FooterLink>
            ))}
          </div>
        </S.FooterInner>

        <S.FooterBottom>{T.COPYRIGHT}</S.FooterBottom>
      </PageContainer>
    </S.FooterRoot>
  );
}
