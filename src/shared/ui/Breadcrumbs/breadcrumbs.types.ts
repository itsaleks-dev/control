export type BreadcrumbLinkType = "internal" | "external" | "archor";

export type BreadcrumbMeta = {
  position?: number;
  itemId?: string;
  url?: string;
};

export type BreadcrumbItem = {
  label: string;
  href?: string;
  linkType?: BreadcrumbLinkType;
  icon?: string;
  isActive?: boolean;
  hidden?: boolean;
  meta?: Record<string, unknown>;
  schema?: BreadcrumbMeta;
};

export type Breadcrumb = {
  items: BreadcrumbItem[];
  enableSchema?: boolean;
};
