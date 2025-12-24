import { CATEGORY_SHOWCASE_CARDS } from "./CategoryShowcase.text";

import * as S from "./CategoryShowcase.styled";

export function CategoryShowcase() {
  return (
    <S.Root>
      <S.Grid>
        {CATEGORY_SHOWCASE_CARDS.map((c) => (
          <S.Card key={c.id} $float={c.float}>
            <S.Image src={c.image} alt={c.label} />
            <S.Overlay />
            <S.Label>{c.label}</S.Label>
          </S.Card>
        ))}
      </S.Grid>
    </S.Root>
  );
}
