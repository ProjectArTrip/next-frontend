import { z } from "zod";

export const SIGN_IN_ERROR_CODES = [
    "AUTH_WEB_SIGN_IN_NOT_ALLOWED",
    "AUTH_ID_TOKEN_INVALID",
    "AUTH_PROVIDER_UNAVAILABLE",
    "AUTH_WEB_SIGN_IN_REQUEST_INVALID",
    "AUTH_WEB_PROVIDER_UNSUPPORTED",
] as const;

export type SignInErrorCode = (typeof SIGN_IN_ERROR_CODES)[number];

const signInErrorSchema = z.enum(SIGN_IN_ERROR_CODES);

export const parseSignInError = (value: string | string[] | undefined): SignInErrorCode | undefined =>
    signInErrorSchema.safeParse(value).data;
