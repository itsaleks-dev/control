export type { CartItem } from "./cart";
export { mergeCarts } from "./cart";

export type { Category, CatalogCategorySlug, CategoryNode } from "./category";

export { isRootCategory, isLeafCategory } from "./category";

export { createCategoryMaps } from "./category";
export { buildCategoryTree } from "./category";
export { slugifyCategory, ensureUniqueCategorySlug } from "./category";
export { getCatalogCategories } from "./category";

export type { Coupon, DiscountType } from "./discount";

export { calcTotal } from "./order";
export { ORDER_STATUS, DELIVERY_METHOD } from "./order";
export type {
  Order,
  OrderId,
  UserId,
  OrderStatus,
  DeliveryMethod,
  OrderItem,
  OrderItemWithTotal,
  RecipientBase,
  WarehouseDelivery,
  PostomatDelivery,
  CourierDelivery,
  DeliveryInfo,
} from "./order";

export type {
  Product,
  ProductPreview,
  ProductGallery,
  ProductReviewStats,
  ProductSEO,
  GalleryImage,
  GalleryVideo,
} from "./products";
export { ProductVolume } from "./products";
export type { ProductVolumeOption } from "./products";
export { enrichProductWithAutoTags } from "./products";
export { NEEDS_KEYWORDS, CONDITION_KEYWORDS } from "./products";
export { VOLUME_UNITS, generateVolumeLabel } from "./products";
export type { VolumeUnit } from "./products";

export type { Review, ReviewStats, ReviewStatus, ReviewRating } from "./review";
export { REVIEW_STATUS } from "./review";
export { calcReviewStats } from "./review";

export type { User, UserRole, CartItem as UserCartItem } from "./user";
export { USER_ROLES, GUEST_USER } from "./user";
export { USER_GUARD_MESSAGES } from "./user";
export { ensureAdmin, ensureLogged, ensureNotGuest, ensureAdminOrOwner } from "./user";
