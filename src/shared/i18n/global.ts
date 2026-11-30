import type { SupportedLocale } from "@/shared/i18n/config";
import type messages from "@/shared/i18n/messages/ko.json";

declare module "next-intl" {
    interface AppConfig {
        Locale: SupportedLocale;
        Messages: typeof messages;
    }
}