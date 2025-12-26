import { Routes, Route } from "react-router-dom";

import { AppLayout } from "@/app/layouts/AppLayout/AppLayout";

import { HomePage } from "@/pages/HomePage/HomePage.view";
import { CatalogPage } from "@/pages/CatalogPage/CatalogPage";
import { ProductPage } from "@/pages/ProductPage/ProductPage";
import CartPage from "@/pages/CartPage/CartPage";
import CheckoutPage from "@/pages/CheckoutPage/CheckoutPage";
import AccountPage from "@/pages/AccountPage/AccountPage";
import AdminPage from "@/pages/AdminPage/AdminPage";
import StaticPage from "@/pages/StaticPage/StaticPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />

        <Route path="catalog" element={<CatalogPage />} />
        <Route path="product/:slug" element={<ProductPage />} />

        <Route path="cart" element={<CartPage />} />
        <Route path="checkout" element={<CheckoutPage />} />

        <Route path="account" element={<AccountPage />} />

        <Route path="admin" element={<AdminPage />} />

        <Route path="page/:slug" element={<StaticPage />} />
      </Route>
    </Routes>
  );
}
