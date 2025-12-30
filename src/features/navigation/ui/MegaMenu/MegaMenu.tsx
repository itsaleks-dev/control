import { Link } from "react-router-dom";

import type { MegaMenuKey } from "@/features/navigation/model";

import * as S from "./MegaMenu.styled";

type CatalogItem = { slug: string; name: string };
type ColumnGroup = { label: string; items: CatalogItem[] };

export type MegaMenuData = readonly CatalogItem[][] | readonly ColumnGroup[];

type Props = {
  variant: MegaMenuKey;
  isOpen: boolean;
  data: MegaMenuData;
  onItemClick?: () => void;
};

export function MegaMenu({ variant, isOpen, data, onItemClick }: Props) {
  return (
    <S.MegaMenuWrapper $isOpen={isOpen}>
      {isOpen && (
        <S.MegaMenuGrid>
          {variant === "catalog" &&
            (data as readonly CatalogItem[][]).map((col, i) => (
              <S.Column key={i}>
                {col.map((item) => (
                  <S.Item key={item.slug}>
                    <Link to={`/catalog?category=${item.slug}`} onClick={onItemClick}>
                      {item.name}
                    </Link>
                  </S.Item>
                ))}
              </S.Column>
            ))}

          {(variant === "needs" || variant === "condition") &&
            (data as readonly ColumnGroup[]).map((col) => (
              <S.Column key={col.label}>
                <S.SectionLabel>{col.label}</S.SectionLabel>

                {col.items.map((item) => (
                  <S.Item key={item.slug}>
                    <Link to={`/catalog?${variant}=${item.slug}`} onClick={onItemClick}>
                      {item.name}
                    </Link>
                  </S.Item>
                ))}
              </S.Column>
            ))}
        </S.MegaMenuGrid>
      )}
    </S.MegaMenuWrapper>
  );
}

export default MegaMenu;
