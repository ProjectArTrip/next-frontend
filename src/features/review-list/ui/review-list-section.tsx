"use client";

import { useState } from "react";
import { useReviews } from "@/features/review-list/model/use-reviews";
import { hasActiveFilters, useReviewListQuery } from "@/features/review-list/model/use-review-list-query";
import { ReviewFilterBar } from "@/features/review-list/ui/review-filter-bar";
import { ReviewListTable } from "@/features/review-list/ui/review-list-table";
import { ReviewDetailModal } from "@/features/review-detail/ui/review-detail-modal";
import { PageSizeSelector } from "@/shared/ui/page-size-selector";
import { Pagination } from "@/shared/ui/pagination";
import { REVIEW_PAGE_SIZE_OPTIONS } from "@/features/review-list/lib/page-size-options";
import type { ReviewPageSize } from "@/features/review-list/lib/page-size-options";

export function ReviewListSection() {
    const { query, filters, setPage, setSort, setPageSize } = useReviewListQuery();
    const { data, isLoading, isError, error, isFetching } = useReviews(query);
    const [detailId, setDetailId] = useState<number | null>(null);

    const items = data?.items ?? [];
    const isEmpty = items.length === 0;
    const filtered = hasActiveFilters(filters);
    const totalElements = data?.totalElements ?? 0;

    if (isLoading) return <TableSkeleton />;
    if (isError) {
        return <p className="text-body-01-regular text-red-500">에러: {error.message}</p>;
    }

    return (
        <div className="flex flex-col gap-4">
            <ReviewFilterBar />

            <div className="flex items-center justify-between gap-3">
                <span className="text-body-03-regular text-text-secondary">총 {totalElements}건</span>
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
                            onView={setDetailId}
                        />
                        <Pagination
                            currentPage={(data?.page ?? 0) + 1}
                            totalPages={data?.totalPages ?? 1}
                            onPageChange={setPage}
                        />
                    </>
                )}
            </div>

            <ReviewDetailModal reviewId={detailId} open={detailId !== null} onClose={() => setDetailId(null)} />
        </div>
    );
}

function EmptyState({ filtered }: { filtered: boolean }) {
    return (
        <p className="py-12 text-center text-body-01-regular text-text-secondary">
            {filtered ? "해당 조건에 일치하는 리뷰가 없습니다." : "등록된 리뷰가 없습니다."}
        </p>
    );
}

function TableSkeleton() {
    return (
        <div className="flex flex-col gap-3">
            {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-12 animate-pulse bg-gray-50" />
            ))}
        </div>
    );
}