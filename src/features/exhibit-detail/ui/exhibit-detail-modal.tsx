"use client";

import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { exhibitDetailQueryOptions } from "@/entities/exhibit/api/exhibit-detail-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HtmlContent } from "@/shared/ui/html-content";
import { DetailSkeleton } from "@/shared/ui/skeleton";

interface ExhibitDetailModalProps {
    exhibitId: number | null;
    open: boolean;
    onClose: () => void;
}

export function ExhibitDetailModal({ exhibitId, open, onClose }: ExhibitDetailModalProps) {
    return (
        <Dialog open={open} onOpenChange={(v) => { if (!v) onClose(); }}>
            <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
                {exhibitId != null && <ModalBody exhibitId={exhibitId} onClose={onClose} />}
            </DialogContent>
        </Dialog>
    );
}

function ModalBody({ exhibitId, onClose }: { exhibitId: number; onClose: () => void }) {
    const t = useTranslations("exhibit");
    const tCommon = useTranslations("common");
    const { data, isLoading, isError } = useQuery(exhibitDetailQueryOptions(exhibitId));

    return (
        <>
            <DialogHeader>
                <DialogTitle>{data?.title ?? t("detail.title")}</DialogTitle>
            </DialogHeader>

            {isLoading && <DetailSkeleton />}
            {isError && (
                <p className="py-8 text-center text-body-02-regular text-red-500">{tCommon("loadFailed")}</p>
            )}
            {data && (
                <div className="flex flex-col gap-6">
                    {data.posterUrl && <PosterImage url={data.posterUrl} title={data.title} />}

                    <DetailSection title={t("sections.basic")}>
                        <DetailRow label={t("fields.title")} value={data.title} />
                        <DetailRow label={t("fields.description")} value={data.description} html />
                        <DetailRow label={t("fields.status")} value={t(`status.${data.status}`)} />
                    </DetailSection>

                    <DetailSection title={t("sections.schedule")}>
                        <div className="grid grid-cols-2 gap-3">
                            <DetailRow label={t("fields.startDate")} value={data.startDate} />
                            <DetailRow label={t("fields.endDate")} value={data.endDate} />
                        </div>
                    </DetailSection>

                    <DetailSection title={t("sections.location")}>
                        <div className="grid grid-cols-2 gap-3">
                            <DetailRow label={t("fields.hallName")} value={data.exhibitHallName} />
                            <DetailRow label={t("fields.isDomestic")} value={data.isDomestic ? t("detail.domestic") : t("detail.overseas")} />
                            <DetailRow label={t("fields.country")} value={data.country} />
                            <DetailRow label={t("fields.region")} value={data.region} />
                            <DetailRow label={t("fields.address")} value={data.address} />
                            <DetailRow label={t("fields.phone")} value={data.phone} />
                        </div>
                        <DetailRow label={t("fields.openingHours")} value={data.openingHours} multiline />
                    </DetailSection>

                    <DetailSection title={t("sections.category")}>
                        <div className="grid grid-cols-2 gap-3">
                            <DetailRow label={t("fields.genres")} value={data.genres?.join(", ")} />
                            <DetailRow label={t("fields.styles")} value={data.styles?.join(", ")} />
                        </div>
                    </DetailSection>

                    {data.ticketUrl?.startsWith("https://") && (
                        <a
                            href={data.ticketUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-body-02-regular text-primary-300 underline underline-offset-2"
                        >
                            {t("detail.ticketLink")}
                        </a>
                    )}

                    <div className="flex justify-end gap-2 border-t border-gray-100 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-md border border-gray-200 px-4 py-2 text-body-02-regular text-text-primary hover:bg-gray-50"
                        >
                            {tCommon("close")}
                        </button>
                        <Link
                            href={`/admin/exhibits/${exhibitId}/edit`}
                            onClick={onClose}
                            className="rounded-md bg-primary-300 px-4 py-2 text-body-02-regular text-white hover:opacity-90"
                        >
                            {t("detail.edit")}
                        </Link>
                    </div>
                </div>
            )}
        </>
    );
}

function DetailSection({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="flex flex-col gap-3">
            <h3 className="text-body-01-bold text-text-primary">{title}</h3>
            {children}
        </section>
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
    return (
        <div className="flex flex-col gap-0.5">
            <dt className="text-body-02-bold text-text-primary">{label}</dt>
            <dd className={`text-body-02-regular text-text-secondary ${multiline ? "whitespace-pre-line" : ""}`}>
                {html && value ? <HtmlContent html={value} /> : value || "-"}
            </dd>
        </div>
    );
}

function PosterImage({ url, title }: { url: string; title: string }) {
    const t = useTranslations("exhibit.detail");
    const [errored, setErrored] = useState(false);

    if (errored) {
        return (
            <div className="flex h-40 w-full items-center justify-center rounded-lg border border-gray-100 bg-gray-50 text-body-02-regular text-text-secondary">
                {t("imageFailed")}
            </div>
        );
    }

    return (
        <div className="flex justify-center">
            <Image
                src={url}
                alt={title}
                width={320}
                height={480}
                unoptimized
                onError={() => setErrored(true)}
                referrerPolicy="no-referrer"
                className="h-auto max-h-[320px] w-auto rounded-lg border border-gray-100 object-contain"
            />
        </div>
    );
}
