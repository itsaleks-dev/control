import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const AccountPage = lazy(() => import("@/pages/AccountPage"));
const CartPage = lazy(() => import("@/pages/CartPage"));
const CheckoutPage = lazy(() => import("@/pages/CheckoutPage"));

export const privateRoutes: RouteObject[] = [
  { path: "account", element: <AccountPage /> },
  { path: "cart", element: <CartPage /> },
  { path: "checkout", element: <CheckoutPage /> },
];
