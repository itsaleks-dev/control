import { PageContainer } from "@/shared/layout";
import { Logo } from "./components/Logo";
import { HeaderNav } from "./components/Navigation";
import { Actions } from "./components/Actions";
import { HeaderRoot, HeaderInner } from "./Header.styled";

export function Header() {
  return (
    <HeaderRoot>
      <PageContainer>
        <HeaderInner>
          <Logo />
          <HeaderNav />
          <Actions />
        </HeaderInner>
      </PageContainer>
    </HeaderRoot>
  );
}
