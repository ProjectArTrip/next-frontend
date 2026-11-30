import { NextResponse, type NextRequest } from "next/server";
import { LOGIN_PATH } from "@/shared/config/auth";

const ACCESS_TOKEN_COOKIE = "accessToken";
const ADMIN_PATH_PREFIX = "/admin/";
const RETURN_PATH_COOKIE = "adminReturnPath";
const RETURN_PATH_COOKIE_PATH = "/admin";
const RETURN_PATH_MAX_AGE_SECONDS = 600;

function toSafeReturnPath(value: string | null | undefined, request: NextRequest): string | null {
    if (!value) return null;
    let url: URL;
    try {
        url = new URL(value, request.nextUrl.origin);
    } catch {
        return null;
    }
    if (url.origin !== request.nextUrl.origin) return null;
    if (!url.pathname.startsWith(ADMIN_PATH_PREFIX) || url.pathname === LOGIN_PATH) return null;
    return url.pathname + url.search;
}

export function proxy(request: NextRequest) {
    const { pathname, search, searchParams } = request.nextUrl;

    if (pathname === LOGIN_PATH) {
        const response = NextResponse.next();
        const returnPath = toSafeReturnPath(searchParams.get("next"), request);
        if (returnPath) {
            response.cookies.set({
                name: RETURN_PATH_COOKIE,
                value: returnPath,
                path: RETURN_PATH_COOKIE_PATH,
                maxAge: RETURN_PATH_MAX_AGE_SECONDS,
                httpOnly: true,
                sameSite: "lax",
                secure: process.env.NODE_ENV === "production",
            });
        }
        return response;
    }

    if (!request.cookies.has(ACCESS_TOKEN_COOKIE)) {
        const loginUrl = new URL(LOGIN_PATH, request.url);
        loginUrl.searchParams.set("next", pathname + search);
        return NextResponse.redirect(loginUrl);
    }

    const returnPath = toSafeReturnPath(request.cookies.get(RETURN_PATH_COOKIE)?.value, request);
    if (returnPath === null) {
        return NextResponse.next();
    }
    const response =
        returnPath === pathname + search
            ? NextResponse.next()
            : NextResponse.redirect(new URL(returnPath, request.url));
    response.cookies.delete({ name: RETURN_PATH_COOKIE, path: RETURN_PATH_COOKIE_PATH });
    return response;
}

export const config = {
    matcher: "/admin/:path*",
};