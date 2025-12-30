import type { Product, ProductPreview } from "@/entities/products";

export function toPreview(p: Product): ProductPreview {
  return {
    id: p.id,
    name: p.nameUa || p.nameEn || p.name,
    nameEn: p.nameEn,
    nameUa: p.nameUa,
    slug: p.slug,
    image:
      p.gallery.find((g) => g.type === "image" && g.isPrimary)?.url ||
      p.gallery.find((g) => g.type === "image")?.url ||
      "",
    price: p.basePrice ?? p.volumes?.[0]?.price ?? 0,
    oldPrice: p.baseOldPrice ?? p.volumes?.[0]?.oldPrice,
    isNew: p.isNew,
    isBestseller: p.isBestseller,
    rating: p.reviewStats?.rating,
    reviewsCount: p.reviewStats?.count,
    volumes: p.volumes ?? [],
    categoryId: p.categoryId,
  };
}
