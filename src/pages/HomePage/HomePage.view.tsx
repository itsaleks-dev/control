import type { ProductPreview } from "@/entities";
import { EmptyState } from "@/shared";

import {
  HeroShowcase,
  EditorialRail,
  BrandPhilosophySection,
  BannersSection,
  ReviewsPreview,
  CooperationBlock,
  InstagramBlock,
} from "./Sections";

import { HOME_PAGE_TEXT as T } from "./HomePage.text";

type Props = {
  products: ProductPreview[];
};

export function HomePageView({ products }: Props) {
  if (!products.length) {
    return <EmptyState title={T.EMPTY.TITLE} description={T.EMPTY.DESCRIPTION} />;
  }

  return (
    <>
      <HeroShowcase />
      <EditorialRail products={products.slice(0, 6)} />
      <BrandPhilosophySection />
      <BannersSection />
      <ReviewsPreview />
      <InstagramBlock />
      <CooperationBlock />
    </>
  );
}
