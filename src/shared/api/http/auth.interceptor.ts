import type { HttpRequest, HttpResponse } from "./http.types";
import { tokenStorage } from "./token.storage";
import { UnauthorizedError } from "./http.errors";
import { requestInterceptors, responseInterceptors } from "./interceptors";
import { store } from "@/app/store";
import { setAuth } from "@/features/auth/model/auth.slice";

requestInterceptors.push((req: HttpRequest) => {
  const token = tokenStorage.get();

  if (token) {
    return {
      ...req,
      headers: {
        ...req.headers,
        Authorization: `Bearer ${token}`,
      },
    };
  }

  return req;
});

responseInterceptors.push((res: HttpResponse<unknown>) => {
  if (res.status === 401) {
    tokenStorage.clear();
    store.dispatch(setAuth(null));
    throw new UnauthorizedError(res.data);
  }

  return res;
});
