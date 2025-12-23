export type BreadcrumbItem = {
  label: string;
  href?: string;
  isActive?: boolean;
  hidden?: boolean;
  linkType?: "internal" | "external";
};

export type BreadcrumbsData = {
  items: BreadcrumbItem[];
};
