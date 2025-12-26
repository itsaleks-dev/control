import * as S from "./ReviewsPreview.styled";
import { REVIEWS } from "./ReviewsPreview.data";
import { REVIEWS_PREVIEW_TEXT as T } from "./ReviewsPreview.text";

export function ReviewsPreview() {
  return (
    <S.Section>
      <S.Header>
        <S.Title>{T.TITLE}</S.Title>
        <S.Subtitle>{T.SUBTITLE}</S.Subtitle>
      </S.Header>

      <S.Root>
        <S.Left>
          <S.Featured>“{REVIEWS[0].text}”</S.Featured>
          <S.Author>
            {REVIEWS[0].author}
            <span>{REVIEWS[0].city}</span>
          </S.Author>
        </S.Left>

        <S.Right>
          <S.Track>
            {[...REVIEWS, ...REVIEWS].map((r, i) => (
              <S.Item key={i}>
                <p>“{r.text}”</p>
                <span>{r.author}</span>
              </S.Item>
            ))}
          </S.Track>
        </S.Right>
      </S.Root>
    </S.Section>
  );
}
