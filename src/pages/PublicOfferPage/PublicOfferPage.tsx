import { PUBLIC_OFFER_TEXT as T } from "./PublicOfferPage.text";
import { PageContainer } from "@/shared/layout";
import * as S from "../DeliveryPaymentPage/DeliveryPaymentPage.styled";

export function PublicOfferPage() {
  return (
    <PageContainer>
      <S.PageRoot>
        {Object.values(T).map((block) => (
          <S.Section key={block.TITLE}>
            <S.SectionHeader>
              <S.Title>{block.TITLE}</S.Title>
              <S.Subtitle>{block.SUBTITLE}</S.Subtitle>
            </S.SectionHeader>

            <S.Block>
              <S.Text>{block.BODY}</S.Text>
            </S.Block>
          </S.Section>
        ))}
      </S.PageRoot>
    </PageContainer>
  );
}
