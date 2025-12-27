import { HttpRequest, HttpResponse } from "./http.types";
import { requestInterceptors, responseInterceptors } from "./interceptors";
import { RawHttpResponse } from "./http.raw";
import { HttpError, NetworkError } from "./http.errors";

export async function http<T = unknown>(config: HttpRequest): Promise<HttpResponse<T>> {
  let request = { ...config };

  requestInterceptors.forEach((i) => {
    request = i(request);
  });

  if (import.meta.env.DEV) {
    throw new NetworkError();
  }

  const res = await fetch(request.url, {
    method: request.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      ...request.headers,
    },
    body: request.body ? JSON.stringify(request.body) : undefined,
  });

  if (!res.ok) {
    throw new HttpError(res.status, res.statusText);
  }

  let raw: RawHttpResponse = {
    status: res.status,
    data: await res.json(),
    headers: res.headers,
  };

  responseInterceptors.forEach((i) => {
    raw = i(raw);
  });

  return {
    status: raw.status,
    data: raw.data as T,
    headers: raw.headers,
  };
}
