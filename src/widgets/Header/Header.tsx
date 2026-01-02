import { useAppDispatch, useAppSelector } from "@/app/store/hooks";

import { buildCatalogMenu, buildNeedsMenu, buildConditionMenu } from "./menu.data";
import { HeaderNav, Actions, BurgerButton } from "./components";
import { LogoLink } from "./components/Logo/LogoLink";

import { PageContainer } from "@/shared/layout";

import { closeMegaMenu, selectMegaMenu } from "@/features/navigation/model";
import { MegaMenu } from "@/features/navigation/ui";
import { selectCategories } from "@/features/categories/model";

import { HeaderRoot, HeaderInner, HoverRoot } from "./Header.styled";

export function Header() {
  const dispatch = useAppDispatch();
  const active = useAppSelector(selectMegaMenu);
  const categories = useAppSelector(selectCategories);

  const catalogItems = buildCatalogMenu(categories);
  const needsMenu = buildNeedsMenu(categories);
  const conditionMenu = buildConditionMenu(categories);

  const catalogCols = [catalogItems.slice(0, 5), catalogItems.slice(5, 10), catalogItems.slice(10)];

  return (
    <HeaderRoot>
      <PageContainer>
        <HoverRoot onMouseLeave={() => dispatch(closeMegaMenu())}>
          <HeaderInner>
            <BurgerButton />
            <LogoLink />
            <HeaderNav />
            <Actions />
          </HeaderInner>
          <MegaMenu
            variant="catalog"
            isOpen={active === "catalog"}
            data={catalogCols}
            onItemClick={() => dispatch(closeMegaMenu())}
          />
          <MegaMenu
            variant="needs"
            isOpen={active === "needs"}
            data={needsMenu}
            onItemClick={() => dispatch(closeMegaMenu())}
          />
          <MegaMenu
            variant="condition"
            isOpen={active === "condition"}
            data={conditionMenu}
            onItemClick={() => dispatch(closeMegaMenu())}
          />
        </HoverRoot>
      </PageContainer>
    </HeaderRoot>
  );
}
