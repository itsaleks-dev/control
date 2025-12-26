import * as S from "./CooperationBlock.styled";
import { COOPERATION_TEXT as T } from "./CooperationBlock.text";

export function CooperationBlock() {
  return (
    <S.Section>
      <S.Header>
        <S.Title>{T.TITLE}</S.Title>
        <S.Subtitle>{T.SUBTITLE}</S.Subtitle>
      </S.Header>

      <S.Root>
        <S.Left>
          <S.Headline>{T.HEADLINE}</S.Headline>

          <S.Benefits>
            {T.BENEFITS.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </S.Benefits>
        </S.Left>

        <S.Right>
          <S.Form>
            <S.Input placeholder={T.FORM.NAME} />
            <S.Input placeholder={T.FORM.PHONE} />
            <S.Input placeholder={T.FORM.CITY} />
            <S.Textarea placeholder={T.FORM.MESSAGE} />
            <S.Button>{T.FORM.BUTTON}</S.Button>
            <S.Note>{T.FORM.NOTE}</S.Note>
          </S.Form>
        </S.Right>
      </S.Root>
    </S.Section>
  );
}
