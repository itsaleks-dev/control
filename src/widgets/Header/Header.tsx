import { PageContainer } from "@/shared/layout";
import { HeaderNav, Actions, BurgerButton } from "./components";
import { LogoLink } from "./components/Logo/LogoLink";
import { HeaderRoot, HeaderInner } from "./Header.styled";

export function Header() {
  return (
    <HeaderRoot>
      <PageContainer>
        <HeaderInner>
          <BurgerButton />
          <LogoLink />
          <HeaderNav />
          <Actions />
        </HeaderInner>
      </PageContainer>
    </HeaderRoot>
  );
}
