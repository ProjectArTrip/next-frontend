"use client";

import { useTranslations } from "next-intl";
import type { BannerListItem } from "@/entities/banner/model/types";
import { useChangeBannerActive } from "@/features/banner-list/model/use-banner-mutations";
import { getApiErrorMessage } from "@/shared/api/error-message";
import { Switch } from "@/shared/ui/switch";

export function BannerActiveSwitch({ banner }: { banner: BannerListItem }) {
    const t = useTranslations("banner.list");
    const { mutate, isPending, variables, error } = useChangeBannerActive(banner.bannerId);

    const active = isPending ? variables : banner.active;

    return (
        <div className="flex flex-col items-center gap-1">
            <Switch
                checked={active}
                aria-disabled={isPending}
                aria-label={t("activeLabel", { title: banner.title })}
                onChange={() => {
                    if (!isPending) mutate(!banner.active);
                }}
            />
            {error && (
                <p role="alert" className="text-body-03-regular text-red-500">
                    {getApiErrorMessage(error) ?? t("changeActiveFailed")}
                </p>
            )}
        </div>
    );
}