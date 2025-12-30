export { ProductCard, ProductList } from "./ui";

export {
  fetchProducts,
  fetchProductById,
  searchProducts,
  createProductThunk,
  updateProductThunk,
  deleteProductThunk,
  productReducer,
  clearSelected,
} from "./model";

export type { FetchProductsResponse } from "./model";

export {
  selectProductState,
  selectProductPreviews,
  selectFullProducts,
  selectProductStatus,
  selectProductSelected,
  selectIsProductsLoaded,
  makeSelectProductBySlug,
} from "./model/product.selectors";

export { toPreview } from "./domain/product.mapper";
export type { ProductStatus, ProductPaginationMeta, ProductState } from "./domain/product.types";
