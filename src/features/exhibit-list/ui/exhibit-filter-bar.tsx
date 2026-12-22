"use client";

import { ExhibitListFilters, useExhibitListQuery } from "@/features/exhibit-list/model/use-exhibit-list-query";
import { EXHIBIT_STATUSES } from "@/entities/exhibit/model/types";
import { domesticRegionsQueryOptions, overseasCountriesQueryOptions } from "@/entities/exhibit/api/location-query";
import { DateRangePicker } from "@/shared/ui/date-range-picker";
import { ActiveFilterChips } from "@/features/exhibit-list/ui/active-filter-chips";
import { ExhibitSearchInput } from "@/features/exhibit-list/ui/exhibit-search-input";
import { MultiFilterDropdown } from "@/shared/ui/multi-filter-dropdown";
import { FilterDropdown } from "@/shared/ui/filter-dropdown";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { useQuery } from "@tanstack/react-query";
import { keywordsQueryOptions } from "@/entities/keyword/api/keywords-query";
import { keywordNamesOf } from "@/entities/keyword/model/types";

export function ExhibitFilterBar() {
    const t = useTranslations("exhibit.filter");
    const { filters, applyFilters, resetFilters } = useExhibitListQuery();
    const statusOptions = EXHIBIT_STATUSES.map((value) => ({ value, label: t(`status.${value}`) }));
    const toOptions = (names: string[]) => names.map((name) => ({ value: name, label: name }));
    const { data: countryOptions = [] } = useQuery({ ...overseasCountriesQueryOptions, select: toOptions });
    const { data: regionOptions = [] } = useQuery({ ...domesticRegionsQueryOptions, select: toOptions });
    const [keyword, setKeyword] = useState(filters.keyword ?? "");

    const { data: genreOptions = [] } = useQuery({
        ...keywordsQueryOptions,
        select: (keywords) => keywordNamesOf(keywords, "GENRE").map((name) => ({ value: name, label: name })),
    });

    const [syncedKeyword, setSyncedKeyword] = useState(filters.keyword);
    if (filters.keyword !== syncedKeyword) {
        setSyncedKeyword(filters.keyword);
        setKeyword(filters.keyword ?? "");
    }

    const handleKeywordSubmit = () => {
        applyFilters({ ...filters, keyword: keyword.trim() || undefined });
    };

    const handleRemoveChip = (key: keyof ExhibitListFilters, value?: string) => {
        if (key === "status") {
            applyFilters({ ...filters, status: filters.status.filter((s) => s !== value) });
        } else if (key === "genre") {
            applyFilters({ ...filters, genre: filters.genre.filter((g) => g !== value) });
        } else {
            applyFilters({ ...filters, [key]: undefined });
        }
    };

    return (
        <div className="flex flex-col gap-4">
            <ExhibitSearchInput
                value={keyword}
                onChange={setKeyword}
                onSubmit={handleKeywordSubmit}
            />
            <div className="flex flex-wrap items-center gap-2">
                <MultiFilterDropdown
                    placeholder={t("statusPlaceholder")}
                    options={statusOptions}
                    value={filters.status}
                    onChange={(value) => applyFilters({ ...filters, status: value })}
                />
                <FilterDropdown
                    placeholder={t("country")}
                    options={[{ value: undefined, label: t("country") }, ...countryOptions]}
                    value={filters.country}
                    onChange={(value) => applyFilters({ ...filters, country: value })}
                />
                <FilterDropdown
                    placeholder={t("region")}
                    options={[{ value: undefined, label: t("region") }, ...regionOptions]}
                    value={filters.region}
                    onChange={(value) => applyFilters({ ...filters, region: value })}
                />
                <MultiFilterDropdown
                    placeholder={t("genre")}
                    options={genreOptions}
                    value={filters.genre}
                    onChange={(value) => applyFilters({ ...filters, genre: value })}
                />
                <DateRangePicker
                    startDate={filters.startDate}
                    endDate={filters.endDate}
                    onChange={({ startDate, endDate }) =>
                        applyFilters({ ...filters, startDate, endDate })
                    }
                />
            </div>
            <ActiveFilterChips
                filters={filters}
                onRemove={handleRemoveChip}
                onReset={resetFilters}
            />
        </div>
    );
}