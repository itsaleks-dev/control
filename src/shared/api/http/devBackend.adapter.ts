import { RawHttpResponse } from "./http.raw";

import { productsApi } from "@/shared/api/fakeApi/Products";
import { categoriesApi } from "@/shared/api/fakeApi/Categories";
import { getUsersApi } from "@/shared/api/fakeApi/Users";
import { ordersApi } from "@/shared/api/fakeApi/Orders";

export async function devBackendAdapter(url: string, body?: unknown): Promise<RawHttpResponse> {
  if (url === "/auth/login") {
    const user = await getUsersApi().loginByEmail((body as any).email);
    return { status: 200, data: user };
  }

  if (url === "/auth/logout") {
    await getUsersApi().logout();
    return { status: 200, data: true };
  }

  if (url === "/products") {
    return { status: 200, data: await productsApi.getProducts() };
  }

  if (url === "/categories") {
    return { status: 200, data: await categoriesApi.getCategories() };
  }

  if (url === "/orders") {
    return { status: 200, data: await ordersApi.getAllOrders((body as any).user) };
  }

  throw new Error(`DEV backend route not implemented: ${url}`);
}
