import { HttpRequest, HttpResponse } from "./http.types";
import { requestInterceptors, responseInterceptors } from "./interceptors";
import { RawHttpResponse } from "./http.raw";
import { HttpError, NetworkError, TimeoutError } from "./http.errors";
import { devBackendAdapter } from "./devBackend.adapter";

import { logger } from "@/shared/lib/logger/logger";
import { normalizeError } from "@/shared/lib/logger/error.normalize";

export async function http<T = unknown>(config: HttpRequest): Promise<HttpResponse<T>> {
  let request = { ...config };

  try {
    requestInterceptors.forEach((i) => {
      request = i(request);
    });

    if (!navigator.onLine) {
      throw new NetworkError();
    }

    if (import.meta.env.DEV) {
      let raw: RawHttpResponse = await devBackendAdapter(request.url, request.body);

      responseInterceptors.forEach((i) => {
        raw = i(raw);
      });

      return {
        status: raw.status,
        data: raw.data as T,
        headers: raw.headers,
      };
    }

    const controller = new AbortController();
    const timeout = request.timeout ?? 15_000;

    const timeoutId = setTimeout(() => controller.abort(), timeout);

    const res = await fetch(request.url, {
      method: request.method ?? "GET",
      headers: {
        "Content-Type": "application/json",
        ...request.headers,
      },
      body: request.body ? JSON.stringify(request.body) : undefined,
      signal: controller.signal,
    }).catch((e) => {
      if (e.name === "AbortError") throw new TimeoutError();
      throw new NetworkError();
    });

    clearTimeout(timeoutId);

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
  } catch (e) {
    const err = normalizeError(e);
    logger.report(err);
    throw err;
  }
}
