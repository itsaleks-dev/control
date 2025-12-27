import { RETURN_PAYMENT_TEXT as T } from "./DeliveryPaymentPage.text";
import { PageContainer } from "@/shared/layout";
import * as S from "./DeliveryPaymentPage.styled";

export function DeliveryPaymentPage() {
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
