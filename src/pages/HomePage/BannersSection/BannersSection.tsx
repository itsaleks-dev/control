import * as S from "./BannersSection.styled";
import { BANNERS } from "./BannersSection.text";

export function BannersSection() {
  return (
    <S.Root>
      <S.Grid>
        {BANNERS.map((b) => (
          <S.Card key={b.id}>
            <S.Image src={b.image} alt={b.label} />
            <S.Overlay />
            <S.Label>{b.label}</S.Label>
          </S.Card>
        ))}
      </S.Grid>
    </S.Root>
  );
}
