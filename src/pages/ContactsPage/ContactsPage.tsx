import { CONTACTS_PAGE_TEXT as T } from "./ContactsPage.text";
import { PageContainer } from "@/shared/layout";
import * as S from "./ContactsPage.styled";

export function ContactsPage() {
  return (
    <PageContainer>
      <S.PageRoot>
        <S.SectionIntro>
          <S.SectionTitle>{T.INTRO.TITLE}</S.SectionTitle>
          <S.SectionHeadline>{T.INTRO.HEADLINE}</S.SectionHeadline>
        </S.SectionIntro>

        <S.HeroGallery>
          <S.HeroImage>
            <img src="/images/others/office.webp" alt="" />
          </S.HeroImage>
          <S.HeroImage>
            <img src="/images/others/office2.webp" alt="" />
          </S.HeroImage>
          <S.HeroImage>
            <img src="/images/others/office3.webp" alt="" />
          </S.HeroImage>
        </S.HeroGallery>

        <S.CardsGrid>
          {Object.values(T.BLOCKS).map((b) => (
            <S.Card key={b.TITLE}>
              <S.Title>{b.TITLE}</S.Title>
              <S.Subtitle>{b.SUBTITLE}</S.Subtitle>
              <S.Text>{b.BODY}</S.Text>
            </S.Card>
          ))}
        </S.CardsGrid>
      </S.PageRoot>
    </PageContainer>
  );
}
