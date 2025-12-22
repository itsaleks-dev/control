import { createCartService } from "./cart.service";
import { createAuthService } from "./auth.service";
import { createSearchService } from "./search.service";

export const appServices = {
  cart: createCartService(),
  auth: createAuthService(),
  search: createSearchService(),
};
