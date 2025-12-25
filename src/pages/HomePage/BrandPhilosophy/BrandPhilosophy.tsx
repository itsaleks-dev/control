import { BRAND_PHILOSOPHY_TEXT as T } from "./BrandPhilosophy.text";
import * as S from "./BrandPhilosophy.styled";

export function BrandPhilosophySection() {
  return (
    <S.Section>
      <S.Eyebrow>{T.EYEBROW}</S.Eyebrow>

      <S.Grid>
        {T.ITEMS.map((item, i) => (
          <S.Item key={i}>
            <S.Title>{item.title}</S.Title>
            <S.Text>{item.text}</S.Text>
          </S.Item>
        ))}
      </S.Grid>
    </S.Section>
  );
}
