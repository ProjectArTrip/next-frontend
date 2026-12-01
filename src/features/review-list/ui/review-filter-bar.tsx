"use client";

import { useState } from "react";
import { useReviewListQuery } from "@/features/review-list/model/use-review-list-query";
import { REVIEW_STATUS_OPTIONS } from "@/features/review-list/lib/filter-options";
import { FilterDropdown } from "@/shared/ui/filter-dropdown";
import { DateRangePicker } from "@/shared/ui/date-range-picker";
import { ReviewSearchInput } from "@/features/review-list/ui/review-search-input";

export function ReviewFilterBar() {
    const { filters, applyFilters, resetFilters } = useReviewListQuery();
    const [keyword, setKeyword] = useState(filters.keyword ?? "");

    const [syncedKeyword, setSyncedKeyword] = useState(filters.keyword);
    if (filters.keyword !== syncedKeyword) {
        setSyncedKeyword(filters.keyword);
        setKeyword(filters.keyword ?? "");
    }

    const handleKeywordSubmit = () => applyFilters({ ...filters, keyword: keyword.trim() || undefined });

    return (
        <div className="flex flex-col gap-4">
            <ReviewSearchInput value={keyword} onChange={setKeyword} onSubmit={handleKeywordSubmit} />
            <div className="flex flex-wrap items-center gap-2">
                <FilterDropdown
                    placeholder="리뷰 상태"
                    options={REVIEW_STATUS_OPTIONS}
                    value={filters.status}
                    onChange={(value) => applyFilters({ ...filters, status: value })}
                />
                <DateRangePicker
                    startDate={filters.startDate}
                    endDate={filters.endDate}
                    onChange={({ startDate, endDate }) => applyFilters({ ...filters, startDate, endDate })}
                />
                <button
                    type="button"
                    onClick={resetFilters}
                    className="text-body-02-regular text-text-secondary underline underline-offset-2 hover:text-text-primary"
                >
                    초기화
                </button>
            </div>
        </div>
    );
}