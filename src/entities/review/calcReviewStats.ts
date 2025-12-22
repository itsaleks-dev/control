import type { Review, ReviewStats, ReviewRating } from "./review.types";

const EMPTY_STATS: ReviewStats = {
  average: 0,
  count: 0,
  stars: {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  },
};

export function calcReviewStats(reviews: Review[]): ReviewStats {
  const approvedReviews = reviews.filter((r) => r.status === "approved");

  if (approvedReviews.length === 0) {
    return { ...EMPTY_STATS };
  }

  let sum = 0;
  const stars = { ...EMPTY_STATS.stars };

  for (const { rating } of approvedReviews) {
    sum += rating;
    stars[rating as ReviewRating]++;
  }

  return {
    average: Number((sum / approvedReviews.length).toFixed(2)),
    count: approvedReviews.length,
    stars,
  };
}
