"use client";

import { useTranslations } from "next-intl";
import { useExhibitReports } from "@/features/exhibit-report-list/model/use-exhibit-reports";
import { useExhibitReportListQuery } from "@/features/exhibit-report-list/model/use-exhibit-report-list-query";
import { ExhibitReportListTable } from "@/features/exhibit-report-list/ui/exhibit-report-list-table";
import { Pagination } from "@/shared/ui/pagination";
import { ListSkeleton } from "@/shared/ui/skeleton";

const PAGE_SIZE = 10;

export function ExhibitReportListSection() {
    const t = useTranslations("exhibitReport");
    const tCommon = useTranslations("common");
    const { page, setPage } = useExhibitReportListQuery();
    const { data, isLoading, isError, error, isFetching } = useExhibitReports({ page, size: PAGE_SIZE });

    const items = data?.items ?? [];
    const totalElements = data?.totalElements ?? 0;

    if (isLoading) return <ListSkeleton />;
    if (isError) return <p className="text-body-01-regular text-red-500">{tCommon("errorMessage", { message: error.message })}</p>;

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <span className="text-body-03-regular text-text-secondary">{tCommon("totalCount", { count: totalElements })}</span>
            </div>

            <div className={isFetching ? "opacity-60 transition-opacity" : ""}>
                {items.length === 0 ? (
                    <p className="py-12 text-center text-body-01-regular text-text-secondary">{t("empty")}</p>
                ) : (
                    <>
                        <ExhibitReportListTable reports={items} />
                        <Pagination
                            currentPage={(data?.page ?? 0) + 1}
                            totalPages={data?.totalPages ?? 1}
                            onPageChange={setPage}
                        />
                    </>
                )}
            </div>
        </div>
    );
}