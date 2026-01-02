import { RouteObject } from "react-router-dom";

import { HomePage } from "@/pages";
import { CatalogPage } from "@/pages";
import { ProductPage } from "@/pages";
import { StaticPage } from "@/pages";
import { ContactsPage } from "@/pages";
import { CooperationPage } from "@/pages";
import { DeliveryPaymentPage } from "@/pages";
import { ReturnExchangePage } from "@/pages";
import { PublicOfferPage } from "@/pages";
import { PrivacyPolicyPage } from "@/pages";
import { AboutPage } from "@/pages";
import { SearchPage } from "@/pages";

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
  { path: "about", element: <AboutPage /> },
  { path: "search", element: <SearchPage /> },
];
