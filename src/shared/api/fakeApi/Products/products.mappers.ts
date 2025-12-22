import type { Product, ProductPreview } from "@/entities/products";

export function productToPreview(p: Product): ProductPreview {
  const primaryImage =
    p.gallery.find((g) => g.type === "image" && g.isPrimary)?.url ||
    p.gallery.find((g) => g.type === "image")?.url ||
    "";

  const basePrice = p.basePrice ?? p.volumes?.[0]?.price ?? 0;
  const baseOldPrice = p.baseOldPrice ?? p.volumes?.[0]?.oldPrice;

  return {
    id: p.id,
    name: p.nameEn || p.nameUa || p.name,
    nameEn: p.nameEn,
    nameUa: p.nameUa,
    slug: p.slug,
    image: primaryImage,
    price: basePrice,
    oldPrice: baseOldPrice,
    isNew: p.isNew,
    isBestseller: p.isBestseller,
    rating: p.reviewStats?.rating,
    reviewsCount: p.reviewStats?.count,
    volumes: p.volumes ?? [],
    categoryId: p.categoryId,
    tags: p.tags ?? [],
    needs: p.needs ?? [],
    condition: p.condition ?? [],
  };
}
