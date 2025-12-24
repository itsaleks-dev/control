import * as S from "./BigHero.styled";
import { BIG_HERO_CONTENT } from "./BigHero.text";

export function BigHero() {
  return (
    <S.Root>
      <S.Grid>
        <S.Card>
          <S.Image />
          <S.Overlay />

          <S.Typography>
            {BIG_HERO_CONTENT.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </S.Typography>

          <S.Slogan>{BIG_HERO_CONTENT.slogan}</S.Slogan>

          <S.Arrows>
            <button>‹</button>
            <button>›</button>
          </S.Arrows>
        </S.Card>
      </S.Grid>
    </S.Root>
  );
}
