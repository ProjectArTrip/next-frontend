"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useCurationListQuery } from "@/features/curation-list/model/use-curation-list-query";
import { ACTIVE_FILTERS, type ActiveFilter } from "@/features/curation-list/lib/filter-options";
import { FilterDropdown } from "@/shared/ui/filter-dropdown";
import { DateRangePicker } from "@/shared/ui/date-range-picker";
import { CurationSearchInput } from "@/features/curation-list/ui/curation-search-input";

export function CurationFilterBar() {
    const t = useTranslations("curation.filter");
    const tCommon = useTranslations("common");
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

    const activeOptions = [
        { value: undefined, label: tCommon("allStatuses") },
        ...ACTIVE_FILTERS.map((value) => ({ value, label: t(`active.${value}`) })),
    ];

    return (
        <div className="flex flex-col gap-4">
            <CurationSearchInput value={keyword} onChange={setKeyword} onSubmit={handleKeywordSubmit} />
            <div className="flex flex-wrap items-center gap-2">
                <FilterDropdown
                    placeholder={t("activePlaceholder")}
                    options={activeOptions}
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
                    {t("reset")}
                </button>
            </div>
        </div>
    );
}