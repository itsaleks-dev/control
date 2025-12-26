import { PageContainer } from "@/shared/layout";
import { Logo, HeaderNav, Actions } from "./components";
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
