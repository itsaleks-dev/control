import * as S from "./VerticalNavStrip.styled";
import { VERTICAL_NAV_ITEMS } from "./VerticalNavStrip.text";
import { useVerticalNavStrip } from "./VerticalNavStrip.hook";

export function VerticalNavStrip() {
  const { active, setActive, buttonsRef, indicatorRef } = useVerticalNavStrip();

  return (
    <S.Root>
      <S.Line />

      <S.Nav>
        <S.Indicator ref={indicatorRef} />

        {VERTICAL_NAV_ITEMS.map((item, i) => (
          <S.NavButton
            key={item.id}
            ref={(el) => {
              buttonsRef.current[i] = el;
            }}
            data-active={active === item.id}
            onClick={() => setActive(item.id)}
          >
            {item.label}
          </S.NavButton>
        ))}
      </S.Nav>

      <S.Line />
    </S.Root>
  );
}
