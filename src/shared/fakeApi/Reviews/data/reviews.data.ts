import type { Review } from "@/entities/review";

export const DEFAULT_REVIEWS: Review[] = [
  {
    id: "r1",
    productId: "p1",
    userId: "u1",
    userName: "Aleksandr",
    rating: 5,
    text: "Дуже крутий продукт!",
    photos: [],
    status: "approved",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
