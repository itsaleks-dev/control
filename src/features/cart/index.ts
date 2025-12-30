export { CartModal } from "./ui";

export { cartReducer } from "./model";
export { cartUIReducer, openCart, closeCart, toggleCart } from "./model";
export { fetchCart, addToCart, removeFromCart, clearCart } from "./model";

export {
  selectCartItems,
  selectCartItemsDetailed,
  selectCartCount,
  selectCartTotal,
  selectIsCartOpen,
} from "./model";

export type { CartItemDetailed } from "./model";

export { useCartActions } from "./hooks";
export { useCartModal } from "./hooks";
export { useCartModalController } from "./hooks";

export {
  loadCartUseCase,
  addToCartUseCase,
  removeFromCartUseCase,
  clearCartUseCase,
} from "./domain";

export { getIncreaseItem, getDecreaseItem } from "./domain";

export type {
  CartItem,
  AddToCartPayload,
  RemoveFromCartPayload,
  CartRepository,
  User,
} from "./domain";

export { CartApiAdapter } from "./infrastructure";
export { CartLocalStorageAdapter } from "./infrastructure";

export { createCartService } from "./services";
