import type { Breadcrumb } from "./breadcrumbs.types";

import type { Category } from "@/entities/category";
import type { Product } from "@/entities/products";

import { NAV_PAGES } from "@/shared/config/navigation";

type Params = {
  pathname: string;
  params?: Record<string, string | undefined>;
  product: Product | undefined;
  category: Category | undefined;
};

export function buildBreadcrumbs({ pathname, params, product, category }: Params): Breadcrumb {
  const items: Breadcrumb["items"] = [];

  items.push({ label: NAV_PAGES["/"], href: "/" });

  const staticLabel = NAV_PAGES[pathname];
  if (staticLabel && pathname !== "/") {
    items.push({ label: staticLabel, isActive: true });
    return { items };
  }

  if (pathname.startsWith("/catalog")) {
    items.push({
      label: NAV_PAGES["/catalog"],
      href: "/catalog",
      isActive: pathname === "/catalog",
    });
  }

  if (category) {
    items.push({
      label: category.name,
      href: `/catalog/${category.slug}`,
      isActive: pathname === `/catalog/${category.slug}`,
    });
  }

  if (product) {
    items.push({ label: product.name, isActive: true });
  }

  if (pathname.startsWith("/page") && params?.slug) {
    items.push({
      label: params.slug.replace(/-/g, " "),
      isActive: true,
    });
  }

  return { items };
}
