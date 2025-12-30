import { Link } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";

import { buildCategoryTree } from "@/entities/category";

import { closeBurger, toggleExpanded } from "@/features/burger/model";
import { selectBurgerOpen, selectBurgerExpanded } from "@/features/burger/model";
import { selectCategories } from "@/features/categories";

import {
  BurgerOverlay,
  BurgerPanel,
  CloseBtn,
  Item,
  CategoryGroup,
  CategoryParent,
  CategoryChildren,
} from "./BurgerMenu.styled";

export function BurgerMenu() {
  const dispatch = useAppDispatch();

  const open = useAppSelector(selectBurgerOpen);
  const expanded = useAppSelector(selectBurgerExpanded);
  const categories = useAppSelector(selectCategories);

  const tree = buildCategoryTree(categories);

  const close = () => dispatch(closeBurger());

  if (!open) return null;

  return (
    <>
      <BurgerOverlay $open={open} onClick={close} />

      <BurgerPanel $open={open}>
        <CloseBtn onClick={close}>✕</CloseBtn>

        {tree.map((root) => (
          <CategoryGroup key={root.id}>
            <CategoryParent
              $expanded={expanded === root.id}
              onClick={() => dispatch(toggleExpanded(root.id))}
            >
              {root.name}
            </CategoryParent>

            <CategoryChildren $visible={expanded === root.id}>
              {root.children.map((child) => (
                <Item key={child.id}>
                  <Link to={`/catalog/${child.slug}`} onClick={close}>
                    {child.name}
                  </Link>
                </Item>
              ))}
            </CategoryChildren>
          </CategoryGroup>
        ))}

        <Item>
          <Link to="/about" onClick={close}>
            Про NEWSHA
          </Link>
        </Item>
        <Item>
          <Link to="/cooperation" onClick={close}>
            Співробітництво
          </Link>
        </Item>
      </BurgerPanel>
    </>
  );
}
