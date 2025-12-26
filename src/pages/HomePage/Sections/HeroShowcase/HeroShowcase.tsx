import { BigHero } from "./BigHero/BigHero";
import { VerticalNavStrip } from "./VerticalNavStrip/VerticalNavStrip";
import { CategoryShowcase } from "./CategoryShowcase/CategoryShowcase";
import * as S from "./HeroShowcase.styled";

export function HeroShowcase() {
  return (
    <S.Root>
      <BigHero />
      <VerticalNavStrip />
      <CategoryShowcase />
    </S.Root>
  );
}
