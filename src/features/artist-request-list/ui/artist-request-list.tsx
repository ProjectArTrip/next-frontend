"use client";

import type { ReactNode } from "react";
import { useFormatter, useTranslations } from "next-intl";
import type { ArtistRequest, ArtistRequestStatus } from "@/entities/artist-request/model/types";
import { getApiErrorMessage } from "@/shared/api/error-message";
import { toSafeHttpUrl } from "@/shared/lib/safe-url";
import { useArtistRequests } from "@/features/artist-request-list/model/use-artist-requests";

const EMPTY = "-";
const CELL = "px-3 py-2";

interface ArtistRequestListProps {
    status?: ArtistRequestStatus;
    renderActions: (request: ArtistRequest) => ReactNode;
}

export function ArtistRequestList({ status, renderActions }: ArtistRequestListProps) {
    const t = useTranslations("artistRequest.list");
    const tStatus = useTranslations("artistRequest.status");
    const format = useFormatter();
    const { data, isPending, isError, error, hasNextPage, fetchNextPage, isFetchingNextPage } =
        useArtistRequests(status);

    if (isPending) return <p className="text-body-02-regular text-text-secondary">{t("loading")}</p>;
    if (isError) {
        return (
            <p className="whitespace-pre-line text-body-02-regular text-red-500">
                {getApiErrorMessage(error) ?? t("loadFailed")}
            </p>
        );
    }

    const requests = data?.pages.flatMap((page) => page.requests) ?? [];
    if (requests.length === 0) return <p className="text-body-02-regular text-text-secondary">{t("empty")}</p>;

    const formatDate = (value: string) =>
        format.dateTime(new Date(value), { year: "numeric", month: "2-digit", day: "2-digit" });

    return (
        <div className="flex flex-col gap-4">
            <table className="w-full border-collapse text-body-02-regular">
                <thead>
                    <tr className="border-b border-gray-100 bg-gray-50 text-left text-text-secondary">
                        <th className={`${CELL} font-medium`}>{t("columns.submittedAt")}</th>
                        <th className={`${CELL} font-medium`}>{t("columns.introduction")}</th>
                        <th className={`${CELL} font-medium`}>{t("columns.portfolio")}</th>
                        <th className={`${CELL} font-medium`}>{t("columns.status")}</th>
                        <th className={`${CELL} font-medium`}>{t("columns.review")}</th>
                        <th className={`${CELL} font-medium`}>{t("columns.actions")}</th>
                    </tr>
                </thead>
                <tbody>
                    {requests.map((request) => {
                        const portfolioUrl = toSafeHttpUrl(request.portfolioUrl);
                        return (
                            <tr key={request.id} className="border-b border-gray-50 align-top text-text-primary">
                                <td className={`${CELL} whitespace-nowrap`}>{formatDate(request.submittedAt)}</td>
                                <td className={`${CELL} max-w-md whitespace-pre-line`}>{request.introduction}</td>
                                <td className={CELL}>
                                    {portfolioUrl ? (
                                        <a href={portfolioUrl} target="_blank" rel="noopener noreferrer" className="text-primary-300 underline">
                                            {t("openPortfolio")}
                                        </a>
                                    ) : (
                                        EMPTY
                                    )}
                                </td>
                                <td className={`${CELL} whitespace-nowrap`}>{tStatus(request.status)}</td>
                                <td className={CELL}>
                                    {request.reviewedAt ? formatDate(request.reviewedAt) : EMPTY}
                                    {request.rejectionReason && (
                                        <p className="mt-1 whitespace-pre-line text-body-03-regular text-text-secondary">
                                            {request.rejectionReason}
                                        </p>
                                    )}
                                </td>
                                <td className={CELL}>{request.status === "PENDING" ? renderActions(request) : null}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>

            {hasNextPage && (
                <button
                    type="button"
                    onClick={() => fetchNextPage()}
                    disabled={isFetchingNextPage}
                    className="self-center rounded-md border border-gray-200 px-4 py-2 text-body-02-regular text-text-primary hover:bg-gray-50 disabled:opacity-40"
                >
                    {isFetchingNextPage ? t("loadingMore") : t("loadMore")}
                </button>
            )}
        </div>
    );
}