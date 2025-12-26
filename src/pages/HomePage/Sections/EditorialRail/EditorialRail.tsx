import { useState } from "react";

import type { ProductPreview } from "@/entities/products";
import { EditorialProductCard } from "@/features/products/ui/EditorialProductCard";
import * as S from "./EditorialRail.styled";
import { EDITORIAL_RAIL_TEXT as T } from "./EditorialRail.text";

type Props = { products: ProductPreview[] };

export function EditorialRail({ products }: Props) {
  const [active, setActive] = useState(1);

  return (
    <S.Section>
      <S.Header>
        <S.Title>{T.TITLE}</S.Title>
        <S.Subtitle>{T.SUBTITLE}</S.Subtitle>
      </S.Header>

      <S.Rail>
        {products.map((p, i) => (
          <EditorialProductCard
            key={p.id}
            product={p}
            active={i === active}
            onActivate={() => setActive(i)}
          />
        ))}
      </S.Rail>
    </S.Section>
  );
}
