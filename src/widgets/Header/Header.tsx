import { PageContainer } from "@/shared/layout";
import { HeaderRoot, HeaderInner, Logo, Nav, Actions } from "./Header.styled";

export function Header() {
  return (
    <HeaderRoot>
      <PageContainer>
        <HeaderInner>
          <Logo>
            <img src="/logo/logo_newsha.svg" alt="logo" />
          </Logo>

          <Nav>
            <a href="#">Каталог</a>
            <a href="#">Потреби</a>
            <a href="#">Тип волосся</a>
            <a href="#">Про бренд</a>
          </Nav>

          <Actions>
            <button>
              <img src="/icons/search.svg" alt="search" />
            </button>
            <button>
              <img src="/icons/user-profile.svg" alt="user" />
            </button>
            <button>
              <img src="/icons/shopping-bag.svg" alt="cart" />
            </button>
          </Actions>
        </HeaderInner>
      </PageContainer>
    </HeaderRoot>
  );
}
