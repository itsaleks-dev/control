import type { BreadcrumbsData } from "./breadcrumbs.types";
import type { Product, Category } from "@/entities";

type Params = {
  pathname: string;
  params?: Record<string, string | undefined>;
  product?: Product;
  category?: Category;
};

export function buildBreadcrumbs({ pathname, params, product, category }: Params): BreadcrumbsData {
  const items: BreadcrumbsData["items"] = [];

  // Home
  items.push({
    label: "Головна",
    href: "/",
  });

  // Catalog root
  if (pathname.startsWith("/catalog")) {
    items.push({
      label: "Каталог",
      href: "/catalog",
      isActive: pathname === "/catalog",
    });
  }

  // Category page
  if (category) {
    items.push({
      label: category.name,
      href: `/catalog/${category.slug}`,
      isActive: pathname === `/catalog/${category.slug}`,
    });
  }

  // Product page
  if (product) {
    items.push({
      label: product.name,
      isActive: true,
    });
  }

  // Static page
  if (pathname.startsWith("/page") && params?.slug) {
    items.push({
      label: params.slug.replace(/-/g, " "),
      isActive: true,
    });
  }

  return { items };
}
