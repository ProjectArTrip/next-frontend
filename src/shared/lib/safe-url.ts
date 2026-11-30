import type { Route } from "next";
const ADMIN_PATH_PREFIX = "/admin/";
const PARSE_BASE = "http://internal.invalid";

export function toSafeHttpUrl(value: string | null): string | null {
    if (!value) return null;
    try {
        const url = new URL(value);
        return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
    } catch {
        return null;
    }
}

export function toSafeAdminPath(value: string | string[] | undefined): Route | null {
    if (typeof value !== "string" || !value) return null;
    let url: URL;
    try {
        url = new URL(value, PARSE_BASE);
    } catch {
        return null;
    }
    if (url.origin !== PARSE_BASE) return null;
    if (!url.pathname.startsWith(ADMIN_PATH_PREFIX)) return null;
    return (url.pathname + url.search) as Route;
}