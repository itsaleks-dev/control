import { useAppSelector } from "@/app";

import { ProductCard } from "@/features/products/ui";

import { selectBestSellers } from "@/features/bestsellersSection";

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
  const bestsellers = useAppSelector(selectBestSellers);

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
