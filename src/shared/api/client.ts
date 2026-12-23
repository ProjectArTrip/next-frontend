import type { ZodType } from "zod";
import { LOGIN_PATH } from "@/shared/config/auth";

const DEFAULT_TIMEOUT_MS = 10_000;
const REISSUE_PATH = "auth/web/reissue";

const rawBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!rawBaseUrl) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL is required");
}

const BASE_URL = rawBaseUrl.replace(/\/+$/, "");

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
type QueryPrimitive = string | number | boolean;

export type QueryParams = Record<string, QueryPrimitive | readonly QueryPrimitive[] | null | undefined>;

interface RequestOptions {
    query?: QueryParams;
    body?: unknown;
    signal?: AbortSignal;
    timeoutMs?: number;
}

interface SchemaOptions<T> extends RequestOptions {
    schema: ZodType<T>;
}

export class ApiError extends Error {
    readonly status: number;
    readonly body: unknown;

    constructor(status: number, body: unknown) {
        super(`API request failed with status ${status}`);
        this.name = "ApiError";
        this.status = status;
        this.body = body;
    }
}

const buildUrl = (path: string, query?: QueryParams): string => {
    const url = new URL(`${BASE_URL}/${path.replace(/^\/+/, "")}`);
    for (const [key, value] of Object.entries(query ?? {})) {
        if (value === undefined || value === null) continue;
        // 배열은 status=A&status=B처럼 같은 키를 반복한다. FastAPI list 쿼리가 받는 형식이다
        const values = typeof value === "object" ? value : [value];
        for (const item of values) url.searchParams.append(key, String(item));
    }
    return url.toString();
};

const send = (method: HttpMethod, path: string, options: RequestOptions): Promise<Response> => {
    const headers = new Headers();
    let body: BodyInit | undefined;

    if (options.body instanceof FormData) {
        body = options.body;
    } else if (options.body !== undefined) {
        headers.set("Content-Type", "application/json");
        body = JSON.stringify(options.body);
    }

    const timeout = AbortSignal.timeout(options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
    const signal = options.signal ? AbortSignal.any([options.signal, timeout]) : timeout;

    return fetch(buildUrl(path, options.query), {
        method,
        headers,
        body,
        credentials: "include",
        signal,
    });
};
let pendingReissue: Promise<boolean> | null = null;

export const reissueSession = (): Promise<boolean> => {
    pendingReissue ??= send("POST", REISSUE_PATH, {})
        .then((response) => response.ok)
        .catch(() => false)
        .finally(() => {
            pendingReissue = null;
        });
    return pendingReissue;
};

const redirectToLogin = () => {
    if (typeof window === "undefined") return;
    const currentPath = window.location.pathname;
    if (!currentPath.startsWith(LOGIN_PATH)) {
        const next = encodeURIComponent(currentPath + window.location.search);
        window.location.href = `${LOGIN_PATH}?next=${next}`;
    }
};

const readErrorBody = async (response: Response): Promise<unknown> => {
    const text = await response.text();
    if (!text) return null;
    try {
        return JSON.parse(text) as unknown;
    } catch {
        return text;
    }
};

const request = async (method: HttpMethod, path: string, options: RequestOptions): Promise<Response> => {
    let response = await send(method, path, options);

    if (response.status === 401 && path !== REISSUE_PATH) {
        const reissued = await reissueSession();
        if (reissued) {
            response = await send(method, path, options);
        }
        if (!reissued || response.status === 401) {
            redirectToLogin();
        }
    }

    if (!response.ok) {
        throw new ApiError(response.status, await readErrorBody(response));
    }
    return response;
};

const get = async <T>(path: string, options: Omit<SchemaOptions<T>, "body">): Promise<T> => {
    const response = await request("GET", path, options);
    return options.schema.parse(await response.json());
};

const getBlob = async (path: string, options: Omit<RequestOptions, "body"> = {}): Promise<Blob> => {
    const response = await request("GET", path, options);
    return response.blob();
};

function createWriter(method: Exclude<HttpMethod, "GET">) {
    function write<T>(path: string, options: SchemaOptions<T>): Promise<T>;
    function write(path: string, options?: RequestOptions): Promise<void>;
    async function write<T>(
        path: string,
        options: RequestOptions & { schema?: ZodType<T> } = {},
    ): Promise<T | void> {
        const response = await request(method, path, options);
        if (!options.schema) return;
        return options.schema.parse(await response.json());
    }
    return write;
}

export const apiClient = {
    get,
    getBlob,
    post: createWriter("POST"),
    put: createWriter("PUT"),
    patch: createWriter("PATCH"),
    delete: createWriter("DELETE"),
};