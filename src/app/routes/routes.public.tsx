import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const HomePage = lazy(() => import("@/pages/HomePage"));
const CatalogPage = lazy(() => import("@/pages/CatalogPage"));
const ProductPage = lazy(() => import("@/pages/ProductPage"));
const StaticPage = lazy(() => import("@/pages/StaticPage"));
const ContactsPage = lazy(() => import("@/pages/ContactsPage"));
const CooperationPage = lazy(() => import("@/pages/CooperationPage"));
const DeliveryPaymentPage = lazy(() => import("@/pages/DeliveryPaymentPage"));
const ReturnExchangePage = lazy(() => import("@/pages/ReturnExchangePage"));
const PublicOfferPage = lazy(() => import("@/pages/PublicOfferPage"));
const PrivacyPolicyPage = lazy(() => import("@/pages/PrivacyPolicyPage"));

export const publicRoutes: RouteObject[] = [
  { index: true, element: <HomePage /> },
  { path: "catalog", element: <CatalogPage /> },
  { path: "product/:slug", element: <ProductPage /> },
  { path: "page/:slug", element: <StaticPage /> },
  { path: "contacts", element: <ContactsPage /> },
  { path: "cooperation", element: <CooperationPage /> },
  { path: "delivery", element: <DeliveryPaymentPage /> },
  { path: "returns", element: <ReturnExchangePage /> },
  { path: "offer", element: <PublicOfferPage /> },
  { path: "privacy", element: <PrivacyPolicyPage /> },
];
