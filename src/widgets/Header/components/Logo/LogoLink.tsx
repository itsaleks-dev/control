import { Link } from "react-router-dom";

import { Logo } from "./Logo";

import { prefetch } from "@/shared/lib/prefetch";
import { productsApi } from "@/shared/fakeApi/Products";

export function LogoLink() {
  return (
    <Link
      to="/"
      onMouseEnter={() =>
        prefetch("home-products", () => productsApi.getProducts({ page: 1, limit: 8 }))
      }
      style={{ display: "inline-block" }}
    >
      <Logo />
    </Link>
  );
}
