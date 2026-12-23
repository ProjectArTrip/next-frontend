"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { useReviews } from "@/features/review-list/model/use-reviews";
import { hasActiveFilters, useReviewListQuery } from "@/features/review-list/model/use-review-list-query";
import { ReviewFilterBar } from "@/features/review-list/ui/review-filter-bar";
import { ReviewListTable } from "@/features/review-list/ui/review-list-table";
import { PageSizeSelector } from "@/shared/ui/page-size-selector";
import { Pagination } from "@/shared/ui/pagination";
import { ListSkeleton } from "@/shared/ui/skeleton";
import { REVIEW_PAGE_SIZE_OPTIONS } from "@/features/review-list/lib/page-size-options";
import type { ReviewPageSize } from "@/features/review-list/lib/page-size-options";
import type { ReviewListItem } from "@/entities/review/model/types";

interface ReviewListSectionProps {
    onView: (id: number) => void;
    renderActions: (review: ReviewListItem) => ReactNode;
}

export function ReviewListSection({ onView, renderActions }: ReviewListSectionProps) {
    const t = useTranslations("common");
    const { query, filters, setPage, setSort, setPageSize } = useReviewListQuery();
    const { data, isLoading, isError, error, isFetching } = useReviews(query);

    const items = data?.items ?? [];
    const isEmpty = items.length === 0;
    const filtered = hasActiveFilters(filters);
    const totalElements = data?.totalElements ?? 0;

    if (isLoading) return <ListSkeleton />;
    if (isError) {
        return <p className="text-body-01-regular text-red-500">{t("errorMessage", { message: error.message })}</p>;
    }

    return (
        <div className="flex flex-col gap-4">
            <ReviewFilterBar />

            <div className="flex items-center justify-between gap-3">
                <span className="text-body-03-regular text-text-secondary">{t("totalCount", { count: totalElements })}</span>
                <PageSizeSelector
                    value={query.size}
                    options={REVIEW_PAGE_SIZE_OPTIONS}
                    onChange={(s) => setPageSize(s as ReviewPageSize)}
                />
            </div>

            <div className={isFetching ? "opacity-60 transition-opacity" : ""}>
                {isEmpty ? (
                    <EmptyState filtered={filtered} />
                ) : (
                    <>
                        <ReviewListTable
                            reviews={items}
                            sort={query.sort}
                            direction={query.direction}
                            onSortChange={setSort}
                            onView={onView}
                            renderActions={renderActions}
                        />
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

function EmptyState({ filtered }: { filtered: boolean }) {
    const t = useTranslations("review.list");

    return (
        <p className="py-12 text-center text-body-01-regular text-text-secondary">
            {filtered ? t("emptyFiltered") : t("empty")}
        </p>
    );
}