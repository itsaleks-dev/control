import { RouteObject } from "react-router-dom";

import { AccountPage } from "@/pages";
import { CartPage } from "@/pages";
import { CheckoutPage } from "@/pages";

export const privateRoutes: RouteObject[] = [
  { path: "account", element: <AccountPage /> },
  { path: "cart", element: <CartPage /> },
  { path: "checkout", element: <CheckoutPage /> },
];
