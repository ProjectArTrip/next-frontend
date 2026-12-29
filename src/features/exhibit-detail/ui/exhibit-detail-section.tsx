"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { exhibitDetailQueryOptions } from "@/entities/exhibit/api/exhibit-detail-query";
import type { ExhibitDetail } from "@/entities/exhibit/model/types";
import { HtmlContent } from "@/shared/ui/html-content";
import { DetailSkeleton } from "@/shared/ui/skeleton";

interface ExhibitDetailSectionProps {
    exhibitId: number;
}

export function ExhibitDetailSection({ exhibitId }: ExhibitDetailSectionProps) {
    const t = useTranslations("exhibit.detail");
    const tCommon = useTranslations("common");
    const { data, isLoading, isError, error } = useQuery(exhibitDetailQueryOptions(exhibitId));

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <Link
                    href="/admin/exhibits"
                    className="flex w-fit items-center gap-2 text-headline font-bold text-text-primary hover:opacity-80"
                >
                    <ChevronLeft className="h-6 w-6" />
                    {t("title")}
                </Link>
                {data && (
                    <Link
                        href={`/admin/exhibits/${exhibitId}/edit`}
                        className="rounded-md bg-primary-300 px-4 py-2 text-body-02-regular text-white hover:opacity-90"
                    >
                        {t("edit")}
                    </Link>
                )}
            </div>

            <section className="flex flex-col gap-6 rounded-2xl border border-gray-50 bg-gray-0 p-8">
                {isLoading && <DetailSkeleton />}
                {isError && (
                    <p className="text-body-01-regular text-red-500">
                        {tCommon("errorMessage", {
                            message: error instanceof Error ? error.message : tCommon("unknownError"),
                        })}
                    </p>
                )}
                {data && <ExhibitDetailView exhibit={data} />}
            </section>
        </div>
    );
}

function ExhibitDetailView({ exhibit }: { exhibit: ExhibitDetail }) {
    const t = useTranslations("exhibit");

    return (
        <div className="flex flex-col gap-8">
            {exhibit.posterUrl && (
                <div className="flex justify-center">
                    <Image
                        src={exhibit.posterUrl}
                        alt={exhibit.title}
                        width={320}
                        height={480}
                        unoptimized
                        className="h-auto max-h-[480px] w-auto rounded-xl border border-gray-100 object-contain shadow-sm"
                    />
                </div>
            )}

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">{t("sections.basic")}</h2>
                <dl className="grid grid-cols-1 gap-3">
                    <DetailRow label={t("fields.title")} value={exhibit.title} />
                    <DetailRow label={t("fields.description")} value={exhibit.description} html />
                    <DetailRow label={t("fields.status")} value={t(`status.${exhibit.status}`)} />
                </dl>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">{t("sections.schedule")}</h2>
                <dl className="grid grid-cols-2 gap-3">
                    <DetailRow label={t("fields.startDate")} value={exhibit.startDate} />
                    <DetailRow label={t("fields.endDate")} value={exhibit.endDate} />
                </dl>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">{t("sections.location")}</h2>
                <dl className="grid grid-cols-2 gap-3">
                    <DetailRow label={t("fields.hallName")} value={exhibit.exhibitHallName} />
                    <DetailRow label={t("fields.region")} value={exhibit.sido} />
                    <DetailRow label={t("fields.city")} value={exhibit.sigugun} />
                    <DetailRow label={t("fields.address")} value={exhibit.address} />
                    <DetailRow label={t("fields.latitude")} value={exhibit.latitude != null ? String(exhibit.latitude) : "-"} />
                    <DetailRow label={t("fields.longitude")} value={exhibit.longitude != null ? String(exhibit.longitude) : "-"} />
                </dl>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">{t("sections.media")}</h2>
                <dl className="grid grid-cols-1 gap-3">
                    <DetailRow label={t("fields.posterUrl")} value={exhibit.posterUrl} />
                    <DetailRow label={t("fields.ticketUrl")} value={exhibit.ticketUrl} />
                </dl>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">{t("sections.operation")}</h2>
                <dl className="grid grid-cols-2 gap-3">
                    <DetailRow label={t("fields.phone")} value={exhibit.phone} />
                    <DetailRow label={t("fields.openingHours")} value={exhibit.openingHours} multiline />
                </dl>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">{t("sections.category")}</h2>
                <dl className="grid grid-cols-2 gap-3">
                    <DetailRow label={t("fields.genres")} value={exhibit.genres?.join(", ")} />
                    <DetailRow label={t("fields.styles")} value={exhibit.styles?.join(", ")} />
                </dl>
            </section>
        </div>
    );
}

function DetailRow({
    label,
    value,
    multiline = false,
    html = false,
}: {
    label: string;
    value?: string | null;
    multiline?: boolean;
    html?: boolean;
}) {
    const wrapClass = multiline ? "whitespace-pre-line" : html ? "" : "truncate";

    return (
        <div className="flex flex-col gap-0.5">
            <dt className="text-body-02-bold text-text-primary">{label}</dt>
            <dd className={`text-body-02-regular text-text-secondary ${wrapClass}`}>
                {html && value ? <HtmlContent html={value} /> : value || "-"}
            </dd>
        </div>
    );
}