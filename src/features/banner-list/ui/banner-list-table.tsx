"use client";

import { useFormatter, useTranslations } from "next-intl";
import type { BannerListItem, BannerStatus } from "@/entities/banner/model/types";
import { BannerActiveSwitch } from "@/features/banner-list/ui/banner-active-switch";
import { Button } from "@/shared/ui/button";

const STATUS_CLASS: Record<BannerStatus, string> = {
    UPCOMING: "bg-blue-50 text-blue-600",
    ONGOING: "bg-green-50 text-green-600",
    FINISHED: "bg-gray-100 text-text-tertiary",
};

interface BannerListTableProps {
    banners: BannerListItem[];
    onEdit: (banner: BannerListItem) => void;
    onDelete: (banner: BannerListItem) => void;
}

export function BannerListTable({ banners, onEdit, onDelete }: BannerListTableProps) {
    const t = useTranslations("banner");
    const tCommon = useTranslations("common");
    const format = useFormatter();

    const formatPeriod = ({ visibleFrom, visibleTo }: BannerListItem) =>
        visibleFrom && visibleTo
            ? format.dateTimeRange(new Date(visibleFrom), new Date(visibleTo), {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
            })
            : "-";

    return (
        <table className="w-full border-collapse">
            <thead>
                <tr className="border-b border-gray-100 text-body-02-regular text-text-secondary">
                    <th className="w-36 px-4 py-3 text-left font-medium">{t("list.columns.image")}</th>
                    <th className="px-4 py-3 text-left font-medium">{t("list.columns.title")}</th>
                    <th className="w-32 px-4 py-3 text-center font-medium">{t("list.columns.type")}</th>
                    <th className="w-60 px-4 py-3 text-center font-medium">{t("list.columns.period")}</th>
                    <th className="w-28 px-4 py-3 text-center font-medium">{t("list.columns.status")}</th>
                    <th className="w-28 px-4 py-3 text-center font-medium">{t("list.columns.active")}</th>
                    <th className="w-40 px-4 py-3 text-center font-medium">{t("list.columns.actions")}</th>
                </tr>
            </thead>
            <tbody>
                {banners.map((banner) => (
                    <tr key={banner.bannerId} className="border-b border-gray-50 text-body-01-regular text-text-primary">
                        <td className="px-4 py-4">
                            {banner.imageUrl ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    src={banner.imageUrl}
                                    alt=""
                                    referrerPolicy="no-referrer"
                                    className="h-14 w-28 rounded-md border border-gray-100 object-cover"
                                />
                            ) : (
                                "-"
                            )}
                        </td>
                        <td className="px-4 py-4">{banner.title}</td>
                        <td className="px-4 py-4 text-center">{t(`type.${banner.bannerType}`)}</td>
                        <td className="px-4 py-4 text-center">{formatPeriod(banner)}</td>
                        <td className="px-4 py-4 text-center">
                            <span
                                className={`inline-flex rounded-full px-3 py-1 text-body-02-bold ${STATUS_CLASS[banner.status]}`}
                            >
                                {t(`status.${banner.status}`)}
                            </span>
                        </td>
                        <td className="px-4 py-4 text-center">
                            <BannerActiveSwitch banner={banner} />
                        </td>
                        <td className="px-4 py-4 text-center">
                            {banner.bannerType === "GENERAL" ? (
                                <div className="flex justify-center gap-2">
                                    <Button size="sm" variant="outline" onClick={() => onEdit(banner)}>
                                        {tCommon("edit")}
                                    </Button>
                                    <Button size="sm" variant="outline" onClick={() => onDelete(banner)}>
                                        {tCommon("delete")}
                                    </Button>
                                </div>
                            ) : (
                                "-"
                            )}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}