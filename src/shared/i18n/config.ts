export const SUPPORTED_LOCALES = ["ko"] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: SupportedLocale = "ko";
export const LOCALE_COOKIE = "locale";

export const isSupportedLocale = (value: string | undefined): value is SupportedLocale =>
    SUPPORTED_LOCALES.some((locale) => locale === value);