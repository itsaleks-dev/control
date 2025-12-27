import { HttpRequest } from "./http.types";
import { RawHttpResponse } from "./http.raw";

export type RequestInterceptor = (req: HttpRequest) => HttpRequest;
export type ResponseInterceptor = (res: RawHttpResponse) => RawHttpResponse;

export const requestInterceptors: RequestInterceptor[] = [];
export const responseInterceptors: ResponseInterceptor[] = [];
