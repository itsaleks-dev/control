import { useMemo } from "react";

import { useAppSelector } from "@/app/store/hooks";

import { selectProductPreviews } from "@/features/products";
import { ProductCard } from "@/features/products";
import { NEW_ARRIVALS_TEXT } from "./NewArrivalsSection.text";

import {
  Section,
  Container,
  Header,
  Title,
  Subtitle,
  List,
  Item,
} from "./NewArrivalsSection.styled";

export function NewArrivalsSection() {
  const products = useAppSelector(selectProductPreviews);

  const newArrivals = useMemo(() => products.filter((p) => p.isNew).slice(0, 4), [products]);

  if (!newArrivals.length) return null;

  return (
    <Section>
      <Container>
        <Header>
          <Title>{NEW_ARRIVALS_TEXT.TITLE}</Title>
          <Subtitle>{NEW_ARRIVALS_TEXT.SUBTITLE}</Subtitle>
        </Header>

        <List>
          {newArrivals.map((product) => (
            <Item key={product.id}>
              <ProductCard product={product} hideTags hideQuantity />
            </Item>
          ))}
        </List>
      </Container>
    </Section>
  );
}
