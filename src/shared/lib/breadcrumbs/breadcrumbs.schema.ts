import type { BreadcrumbsData } from "./breadcrumbs.types";

export function buildBreadcrumbsSchema(breadcrumbs: BreadcrumbsData, origin: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.items
      .filter((i) => i.href)
      .map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.label,
        item: `${origin}${item.href}`,
      })),
  };
}
