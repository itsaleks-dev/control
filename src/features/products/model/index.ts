export { productReducer, clearSelected } from "./product.slice";

export type { FetchProductsResponse } from "./product.thunks";
export {
  fetchProducts,
  fetchProductById,
  searchProducts,
  createProductThunk,
  updateProductThunk,
  deleteProductThunk,
} from "./product.thunks";

export {
  selectProductState,
  selectProductPreviews,
  selectFullProducts,
  selectProductStatus,
  selectProductSelected,
  selectIsProductsLoaded,
  makeSelectProductBySlug,
} from "./product.selectors";
