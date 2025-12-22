export type Category = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId: string | null;
  isActive: boolean;
  order: number;
};

export type CatalogCategorySlug =
  | "shampoo-cleansing"
  | "conditioners"
  | "masks-treatment"
  | "leave-in-care"
  | "oils"
  | "heat-protection"
  | "medical-line"
  | "styling"
  | "color-masks"
  | "travel-size"
  | "body-care"
  | "for-men"
  | "tools-accessories"
  | "gifts";

export interface CategoryNode extends Category {
  children: CategoryNode[];
}
