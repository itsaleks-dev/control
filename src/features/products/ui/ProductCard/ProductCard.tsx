import { Link } from "react-router-dom";

import { formatPrice, RatingStars, QuantityControl } from "@/shared";
import { ROUTES } from "@/app";

import { useProductCard } from "./hooks";
import { PRODUCT_CARD_TEXT } from "./ProductCard.text";

import type { ProductPreview } from "@/entities";

import { VolumeSelectorList } from "./VolumeSelectorList/VolumeSelectorList";
import { useWishlist } from "@/features/wishlist/useWishlist";
import { useAnalytics } from "@/app/providers/AnalyticsProvider/AnalyticsContext";

import {
  Card,
  ImageWrapper,
  Image,
  WishlistBtn,
  Badge,
  BadgesRow,
  BottomPanel,
  Title,
  TagRow,
  Tag,
  BuyButton,
  RatingRow,
  PriceSmall,
  ActionsRow,
} from "./ProductCard.styled";

type ProductCardProps = {
  product: ProductPreview;
  hideVolumes?: boolean;
  hideTags?: boolean;
  hideQuantity?: boolean;
};

export function ProductCard({
  product,
  hideVolumes = false,
  hideTags = false,
  hideQuantity = false,
}: ProductCardProps) {
  const {
    imgRef,
    qtyRef,
    selected,
    qty,
    currentImage,
    totalPrice,
    canBuy,
    productRating,
    productReviewsCount,
    handleSelectVolume,
    handleDecrease,
    handleIncrease,
    handleBuy,
  } = useProductCard(product);

  const { toggle, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);

  const volumes = product.volumes ?? [];
  const tags = product.tags ?? [];

  const analytics = useAnalytics();

  return (
    <Card>
      <ImageWrapper>
        <Link to={ROUTES.PRODUCT(product.slug)}>
          <Image ref={imgRef} src={currentImage} alt={product.name} />
        </Link>

        <WishlistBtn type="button" $active={isWishlisted} onClick={() => toggle(product.id)}>
          <img src="/icons/favorite.svg" alt={PRODUCT_CARD_TEXT.WISHLIST_ALT} />
        </WishlistBtn>

        {(product.isNew || product.isBestseller) && (
          <BadgesRow>
            {product.isNew && <Badge>{PRODUCT_CARD_TEXT.BADGE_NEW}</Badge>}
            {product.isBestseller && (
              <Badge $variant="secondary">{PRODUCT_CARD_TEXT.BADGE_TOP}</Badge>
            )}
          </BadgesRow>
        )}

        {!hideVolumes && volumes.length > 0 && (
          <VolumeSelectorList volumes={volumes} selected={selected} onSelect={handleSelectVolume} />
        )}
      </ImageWrapper>

      <BottomPanel>
        <RatingRow>
          <RatingStars rating={productRating} reviews={productReviewsCount} />
          <PriceSmall>{formatPrice(totalPrice)}</PriceSmall>
        </RatingRow>

        <Link to={ROUTES.PRODUCT(product.slug)} style={{ textDecoration: "none" }}>
          <Title>
            <span className="en">{product.nameEn}</span>
            <span className="ua">{product.nameUa}</span>
          </Title>
        </Link>

        {!hideTags && tags.length > 0 && (
          <TagRow>
            {tags.slice(0, 3).map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </TagRow>
        )}

        <ActionsRow>
          <BuyButton
            type="button"
            disabled={!canBuy}
            onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
              e.preventDefault();

              handleBuy();

              analytics.track({
                type: "add_to_cart",
                productId: product.id,
                price: totalPrice,
                qty,
              });
            }}
          >
            {PRODUCT_CARD_TEXT.BUY}
          </BuyButton>

          {!hideQuantity && (
            <QuantityControl
              qty={qty}
              qtyRef={qtyRef}
              onDecrease={handleDecrease}
              onIncrease={handleIncrease}
            />
          )}
        </ActionsRow>
      </BottomPanel>
    </Card>
  );
}
