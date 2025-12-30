import type { ProductPreview } from "@/entities/products";

import * as S from "./EditorialProductCard.styled";

type Props = {
  product: ProductPreview;
  active: boolean;
  onActivate: () => void;
};

export function EditorialProductCard({ product, active, onActivate }: Props) {
  return (
    <S.Item $active={active} onMouseEnter={onActivate}>
      <S.CardLink to={`/product/${product.slug}`}>
        <S.Card $active={active}>
          <S.Image src={product.image} alt={product.nameEn} $active={active} />
          <S.Overlay />
          <S.Label $active={active}>{product.nameEn}</S.Label>
        </S.Card>
      </S.CardLink>
    </S.Item>
  );
}
