export { productReducer, clearSelected } from "./product.slice";

export {
  selectProductState,
  selectProductPreviews,
  selectFullProducts,
  selectProductStatus,
  selectProductSelected,
  selectIsProductsLoaded,
  makeSelectProductBySlug,
} from "./product.selectors";

export type { FetchProductsResponse } from "./product.thunks";
export {
  fetchProducts,
  fetchProductById,
  searchProducts,
  createProductThunk,
  updateProductThunk,
  deleteProductThunk,
} from "./product.thunks";
