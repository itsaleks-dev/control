import type { RatingStarsProps } from "./RatingStars.types";

import { RatingWrapper, Stars, RatingValue, RatingCount } from "./RatingStars.styled";

export function RatingStars({
  rating = 0,
  reviews = 0,
  max = 5,
  showValue = true,
  showCount = true,
}: RatingStarsProps) {
  const filled = Math.round(rating);

  return (
    <RatingWrapper>
      <Stars aria-hidden="true">
        {Array.from({ length: max }).map((_, i) => (
          <span key={i}>{i < filled ? "★" : "☆"}</span>
        ))}
      </Stars>

      {showValue && rating > 0 && <RatingValue>{rating.toFixed(1)}</RatingValue>}
      {showCount && reviews > 0 && <RatingCount>({reviews})</RatingCount>}
    </RatingWrapper>
  );
}
