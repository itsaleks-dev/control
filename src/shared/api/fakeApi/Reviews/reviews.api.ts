import type { Review, ReviewStatus, ReviewRating } from "@/entities/review";
import type { User } from "@/entities/user";
import { USER_ROLES } from "@/entities/user";
import { ensureAdmin, ensureNotGuest, ensureAdminOrOwner } from "@/entities/user";

import { wait } from "@/shared/lib";

import { DEFAULT_REVIEWS } from "./data/reviews.data";
import { REVIEWS_API_MESSAGES } from "./reviews.messages";

let reviews: Review[] = [...DEFAULT_REVIEWS];

export function __resetReviews(data?: Review[]) {
  reviews = data ?? [];
}

export const reviewsApi = {
  async getReviews(productId: string): Promise<Review[]> {
    await wait();
    return reviews.filter((r) => r.productId === productId && r.status === "approved");
  },

  async getAllReviewsForProduct(productId: string, admin: User): Promise<Review[]> {
    await wait();
    ensureAdmin(admin);
    return reviews.filter((r) => r.productId === productId);
  },

  async addReview(
    productId: string,
    data: {
      rating: ReviewRating;
      text?: string;
      photos?: string[];
    },
    user: User,
  ): Promise<Review> {
    await wait();
    ensureNotGuest(user, REVIEWS_API_MESSAGES.AUTH_ONLY_REVIEW);

    const now = new Date().toISOString();

    const review: Review = {
      id: `r-${Date.now()}`,
      productId,
      userId: user.id,
      userName: user.name,
      rating: data.rating,
      text: data.text,
      photos: data.photos ?? [],
      status: "pending",
      createdAt: now,
      updatedAt: now,
    };

    reviews.push(review);
    return review;
  },

  async updateReview(
    id: string,
    patch: Partial<Pick<Review, "rating" | "text" | "photos">>,
    user: User,
  ): Promise<Review> {
    await wait();

    const existing = reviews.find((r) => r.id === id);
    if (!existing) {
      throw new Error(REVIEWS_API_MESSAGES.REVIEW_NOT_FOUND);
    }

    ensureAdminOrOwner(user, existing.userId, REVIEWS_API_MESSAGES.INSUFFICIENT_RIGHTS);

    Object.assign(existing, patch, {
      status: user.role === USER_ROLES.ADMIN ? existing.status : "pending",
      updatedAt: new Date().toISOString(),
    });

    return existing;
  },

  async deleteReview(id: string, user: User): Promise<boolean> {
    await wait();

    const existing = reviews.find((r) => r.id === id);
    if (!existing) return false;

    ensureAdminOrOwner(user, existing.userId, REVIEWS_API_MESSAGES.INSUFFICIENT_RIGHTS);

    const before = reviews.length;
    reviews = reviews.filter((r) => r.id !== id);
    return reviews.length < before;
  },

  async setStatus(id: string, status: ReviewStatus, admin: User): Promise<Review> {
    await wait();
    ensureAdmin(admin);

    const existing = reviews.find((r) => r.id === id);
    if (!existing) {
      throw new Error(REVIEWS_API_MESSAGES.REVIEW_NOT_FOUND);
    }

    existing.status = status;
    existing.updatedAt = new Date().toISOString();

    return existing;
  },
};
