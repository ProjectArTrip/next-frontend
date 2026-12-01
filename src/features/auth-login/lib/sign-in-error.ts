import { z } from "zod";

// 백엔드 AuthError.code와 글자까지 같은 계약 값. 로그인 콜백 실패 리다이렉트의 ?error= 로 들어온다
export const SIGN_IN_ERROR_CODES = [
    "AUTH_WEB_SIGN_IN_NOT_ALLOWED",
    "AUTH_ID_TOKEN_INVALID",
    "AUTH_PROVIDER_UNAVAILABLE",
    "AUTH_WEB_SIGN_IN_REQUEST_INVALID",
    "AUTH_WEB_PROVIDER_UNSUPPORTED",
] as const;

export type SignInErrorCode = (typeof SIGN_IN_ERROR_CODES)[number];

const signInErrorSchema = z.enum(SIGN_IN_ERROR_CODES);

// URL은 누구나 만들 수 있는 외부 입력이라 허용 목록에 없는 값(배열, 임의 문장 포함)은 버린다
export const parseSignInError = (value: string | string[] | undefined): SignInErrorCode | undefined =>
    signInErrorSchema.safeParse(value).data;
