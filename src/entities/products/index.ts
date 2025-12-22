export type {
  Product,
  ProductPreview,
  ProductGallery,
  ProductReviewStats,
  ProductSEO,
} from "./products.types";

export { ProductVolume } from "./productVolume.types";
export type { ProductVolumeOption } from "./productVolume.types";

export type { VolumeUnit } from "./lib";
export { generateVolumeLabel } from "./lib";

export { enrichProductWithAutoTags } from "./enrichProduct";
