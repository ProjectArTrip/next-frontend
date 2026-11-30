export type SocialProvider = "kakao" | "apple" | "google";

export const getOAuthStartUrl = (provider: SocialProvider): string => {
    const base = process.env.NEXT_PUBLIC_API_BASE_URL;

    if (!base) {
        throw new Error("NEXT_PUBLIC_API_BASE_URL is not set. Check your environment variables.");
    }

    return `${base}/oauth2/authorization/${provider}`;
    
}
export const LOGIN_PATH = "/admin/login";
export const ADMIN_HOME_PATH = "/admin/exhibits";