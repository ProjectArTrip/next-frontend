import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import { DEFAULT_LOCALE, LOCALE_COOKIE, isSupportedLocale } from "@/shared/i18n/config";

export default getRequestConfig(async () => {
    const cookieLocale = (await cookies()).get(LOCALE_COOKIE)?.value;
    const locale = isSupportedLocale(cookieLocale) ? cookieLocale : DEFAULT_LOCALE;

    return {
        locale,
        timeZone: "Asia/Seoul",
        messages: (await import(`./messages/${locale}.json`)).default,
    };
});