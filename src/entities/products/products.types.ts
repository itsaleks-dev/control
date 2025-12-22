import type { ProductVolumeOption } from "./productVolume.types";

export type GalleryImage = {
  type: "image";
  url: string;
  alt?: string;
  isPrimary?: boolean;
  lazy?: boolean;
};

export type GalleryVideo = {
  type: "video";
  url: string;
  autoplay?: boolean;
  loop?: boolean;
  thumbnail?: string;
};

export type ProductGallery = Array<GalleryImage | GalleryVideo>;

export type ProductReviewStats = {
  rating: number;
  count: number;
  breakdown: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
};

export type ProductSEO = {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
};

export type Product = {
  id: string;
  code: string;
  name: string;
  nameEn: string;
  nameUa: string;
  slug: string;
  categoryId: string;

  image?: string;
  gallery: ProductGallery;

  price?: number;
  oldPrice?: number;

  shortDescription: string;
  description: string;
  howToUse?: string;
  effects?: string;
  ingredients?: string;

  basePrice?: number;
  baseOldPrice?: number;

  volumes?: ProductVolumeOption[];

  tags?: string[];
  needs?: string[];
  condition?: string[];

  isNew?: boolean;
  isBestseller?: boolean;
  isActive: boolean;

  reviewStats?: ProductReviewStats;
  seo?: ProductSEO;
};

export type ProductPreview = {
  id: string;
  name: string;
  nameEn: string;
  nameUa: string;
  slug: string;
  image: string;
  price: number;
  oldPrice?: number;
  isNew?: boolean;
  isBestseller?: boolean;
  rating?: number;
  reviewsCount?: number;
  volumes?: ProductVolumeOption[];
  categoryId: string;
  tags?: string[];
  needs?: string[];
  condition?: string[];
};
