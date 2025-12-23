import { useMemo } from "react";

import { useAppSelector } from "@/app/store/hooks";

import { selectProductPreviews } from "@/features/products";
import { ProductCard } from "@/features/products";
import { BEST_SELLERS_TEXT } from "./BestSellersSection.text";

import {
  Section,
  Container,
  Header,
  Title,
  Subtitle,
  List,
  Item,
} from "./BestSellersSection.styled";

export function BestSellersSection() {
  const products = useAppSelector(selectProductPreviews);

  const bestsellers = useMemo(() => products.filter((p) => p.isBestseller).slice(0, 4), [products]);

  if (!bestsellers.length) return null;

  return (
    <Section>
      <Container>
        <Header>
          <Title>{BEST_SELLERS_TEXT.TITLE}</Title>
          <Subtitle>{BEST_SELLERS_TEXT.SUBTITLE}</Subtitle>
        </Header>

        <List>
          {bestsellers.map((product) => (
            <Item key={product.id}>
              <ProductCard product={product} hideVolumes hideTags hideQuantity />
            </Item>
          ))}
        </List>
      </Container>
    </Section>
  );
}
