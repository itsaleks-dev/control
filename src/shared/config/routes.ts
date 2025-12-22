export const ROUTES = {
  HOME: "/",

  CATALOG: "/catalog",
  CATEGORY: (slug: string | ":slug") => `/catalog/${slug}`,

  PRODUCTS: "/products",
  PRODUCT: (slug: string | ":slug") => `/products/${slug}`,

  NEEDS: (slug?: string | ":slug") => (slug ? `/needs/${slug}` : "/needs"),

  CONDITION: (root?: string | ":slug", slug?: string | ":slug") => {
    if (slug) return `/condition/${slug}`;
    if (root) return `/condition/${root}`;
    return "/condition";
  },

  ABOUT_NEWSHA: "/about-newsha",
  CONTACT_US: "/contact-us",
  COOPERATION: "/cooperation",
  DELIVERY_PAYMENT: "/delivery-payment",
  PRIVACY_POLICY: "/privacy-policy",
  PUBLIC_OFFER: "/public-offer",
  RETURN_EXCHANGE: "/return-exchange",

  CHECKOUT: "/checkout",

  ACCOUNT: "/account",
} as const;
