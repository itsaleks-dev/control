import { combineReducers } from "@reduxjs/toolkit";

import { cartUIReducer } from "@/features/cart/model/cartUI.slice";
import { cartReducer } from "@/features/cart/model/cart.slice";
import { categoryReducer } from "@/features/categories/model/category.slice";
import { productReducer } from "@/features/products/model/product.slice";
import { authUIReducer } from "@/features/auth/model/authUI.slice";
import { authReducer } from "@/features/auth/model/auth.slice";
import { burgerUIReducer } from "@/features/burger/model";
import { consultationUIReducer } from "@/features/consultation";
import { megaMenuReducer } from "@/features/navigation";
import { searchReducer } from "@/features/search/model";

export const rootReducer = combineReducers({
  cart: cartReducer,
  cartUI: cartUIReducer,
  category: categoryReducer,
  product: productReducer,
  authUI: authUIReducer,
  auth: authReducer,
  burgerUI: burgerUIReducer,
  consultationUI: consultationUIReducer,
  megaMenu: megaMenuReducer,
  search: searchReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
