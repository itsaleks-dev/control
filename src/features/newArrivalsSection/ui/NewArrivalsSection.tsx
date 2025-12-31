import { useAppSelector } from "@/app/store/hooks";

import { ProductCard } from "@/features/products/ui";

import { selectNewArrivals } from "@/features/newArrivalsSection/model";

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
  const newArrivals = useAppSelector(selectNewArrivals);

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
