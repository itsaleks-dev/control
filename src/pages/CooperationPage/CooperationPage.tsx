import { PARTNERSHIP_PAGE_TEXT as T } from "./CooperationPage.text";
import * as S from "./CooperationPage.styled";

export function CooperationPage() {
  return (
    <S.PageRoot>
      <S.Hero>
        <S.HeroContent>
          <h1>{T.HERO.TITLE}</h1>
          <p>{T.HERO.SUBTITLE}</p>

          <S.HeroActions>
            <div>
              <small>{T.HERO.BUYERS.TOP}</small>
              <button>{T.HERO.BUYERS.BUTTON}</button>
            </div>
            <div>
              <small>{T.HERO.PARTNERS.TOP}</small>
              <button className="outline">{T.HERO.PARTNERS.BUTTON}</button>
            </div>
          </S.HeroActions>
        </S.HeroContent>
      </S.Hero>

      <S.Section>
        <S.SectionIntro>
          <h2>{T.ABOUT.TITLE}</h2>
          <span>{T.ABOUT.SUBTITLE}</span>
        </S.SectionIntro>

        {T.ABOUT.TEXT.map((t) => (
          <p key={t}>{t}</p>
        ))}

        <S.FeatureGrid>
          {T.ABOUT.FEATURES.map((f) => (
            <S.FeatureCard key={f}>{f}</S.FeatureCard>
          ))}
        </S.FeatureGrid>

        <S.Transition>{T.ABOUT.TRANSITION}</S.Transition>
      </S.Section>

      <S.Section>
        <h2>{T.BRANDS.TITLE}</h2>
        <S.BrandsCarousel>
          <S.BrandsTrack>
            {[...Array(10)].map((_, i) => (
              <S.BrandLogo key={i}>
                <img src={`/images/brands/${i + 1}.png`} />
              </S.BrandLogo>
            ))}

            {[...Array(10)].map((_, i) => (
              <S.BrandLogo key={`clone-${i}`}>
                <img src={`/images/brands/${i + 1}.png`} />
              </S.BrandLogo>
            ))}
          </S.BrandsTrack>
        </S.BrandsCarousel>
      </S.Section>
    </S.PageRoot>
  );
}
