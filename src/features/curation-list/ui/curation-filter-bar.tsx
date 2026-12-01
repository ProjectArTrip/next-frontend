"use client";

import { useState } from "react";
import { useCurationListQuery } from "@/features/curation-list/model/use-curation-list-query";
import { ACTIVE_OPTIONS, type ActiveFilter } from "@/features/curation-list/lib/filter-options";
import { FilterDropdown } from "@/shared/ui/filter-dropdown";
import { DateRangePicker } from "@/shared/ui/date-range-picker";
import { CurationSearchInput } from "@/features/curation-list/ui/curation-search-input";

export function CurationFilterBar() {
    const { filters, applyFilters, resetFilters } = useCurationListQuery();
    const [keyword, setKeyword] = useState(filters.keyword ?? "");

    const [syncedKeyword, setSyncedKeyword] = useState(filters.keyword);
    if (filters.keyword !== syncedKeyword) {
        setSyncedKeyword(filters.keyword);
        setKeyword(filters.keyword ?? "");
    }

    const handleKeywordSubmit = () => applyFilters({ ...filters, keyword: keyword.trim() || undefined });

    const activeValue: ActiveFilter | undefined =
        filters.active === undefined ? undefined : filters.active ? "on" : "off";

    return (
        <div className="flex flex-col gap-4">
            <CurationSearchInput value={keyword} onChange={setKeyword} onSubmit={handleKeywordSubmit} />
            <div className="flex flex-wrap items-center gap-2">
                <FilterDropdown
                    placeholder="노출 상태"
                    options={ACTIVE_OPTIONS}
                    value={activeValue}
                    onChange={(v) => applyFilters({ ...filters, active: v === undefined ? undefined : v === "on" })}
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
                    전체 초기화
                </button>
            </div>
        </div>
    );
}