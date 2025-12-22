export enum ProductVolume {
  V1 = 1,
  V2 = 2,
  V10 = 10,
  V15 = 15,
  V20 = 20,
  V30 = 30,
  V50 = 50,
  V75 = 75,
  V80 = 80,
  V100 = 100,
  V125 = 125,
  V150 = 150,
  V200 = 200,
  V250 = 250,
  V300 = 300,
  V500 = 500,
  V1000 = 1000,
}

export type ProductVolumeOption = {
  value: ProductVolume;
  label: string;
  code?: string;
  price: number;
  oldPrice?: number;
  image?: string;
  inStock: boolean;
  stock?: number;
  unit?: "ml" | "g" | "pcs";
  discountPercent?: number;
};
