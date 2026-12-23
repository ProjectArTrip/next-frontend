"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Plus, X } from "lucide-react";
import { getExhibits } from "@/entities/exhibit/api/get-exhibits";
import { FilterDropdown } from "@/shared/ui/filter-dropdown";
import { ListSkeleton } from "@/shared/ui/skeleton";
import type { ExhibitListItem } from "@/entities/exhibit/model/types";
import { useTranslations } from "next-intl";
import { getApiErrorMessage } from "@/shared/api/error-message";
import { domesticRegionsQueryOptions, overseasCountriesQueryOptions } from "@/entities/exhibit/api/location-query";

export interface SelectedExhibit {
    exhibitId: number;
    title: string;
}

interface ExhibitPickerProps {
    selected: SelectedExhibit[];
    onChange: (next: SelectedExhibit[]) => void;
}

export function ExhibitPicker({ selected, onChange }: ExhibitPickerProps) {
    const [country, setCountry] = useState("");
    const [region, setRegion] = useState("");
    const t = useTranslations("curation.exhibitPicker");

    const { data: countries = [] } = useQuery(overseasCountriesQueryOptions);
    const { data: regions = [] } = useQuery(domesticRegionsQueryOptions);

    const countryOptions = [
        { value: undefined, label: t("countryPlaceholder") },
        ...countries.map((c) => ({ value: c, label: c })),
    ];
    const regionOptions = [
        { value: undefined, label: t("regionPlaceholder") },
        ...regions.map((r) => ({ value: r, label: r })),
    ];

    const activeFilter = country ? { country } : region ? { region } : null;

    const { data: exhibitData, isFetching, error } = useQuery({
        queryKey: ["exhibit-picker", activeFilter],
        queryFn: ({ signal }) => getExhibits({ ...activeFilter, size: 50 }, signal),
        enabled: activeFilter !== null,
    });

    const results = exhibitData?.items ?? [];
    const selectedIds = new Set(selected.map((s) => s.exhibitId));

    const add = (item: ExhibitListItem) => {
        if (selectedIds.has(item.exhibitId)) return;
        onChange([...selected, { exhibitId: item.exhibitId, title: item.title }]);
    };
    const remove = (id: number) => onChange(selected.filter((s) => s.exhibitId !== id));

    return (
        <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
                <FilterDropdown
                    placeholder={t("countryPlaceholder")}
                    options={countryOptions}
                    value={country || undefined}
                    onChange={(v) => { setCountry(v ?? ""); setRegion(""); }}
                    disabled={region !== ""}
                />
                <FilterDropdown
                    placeholder={t("regionPlaceholder")}
                    options={regionOptions}
                    value={region || undefined}
                    onChange={(v) => { setRegion(v ?? ""); setCountry(""); }}
                    disabled={country !== ""}
                />
            </div>

            {activeFilter && (
                <div className="max-h-48 overflow-y-auto rounded-md border border-gray-100">
                    {isFetching ? (
                        <ListSkeleton rows={3} className="p-2" />
                    ) : error ? (
                        // 요청 실패를 빈 목록과 구분한다. 서버 문구(detail)가 있으면 그대로 보여 준다
                        <p role="alert" className="whitespace-pre-line p-3 text-body-02-regular text-red-500">
                            {getApiErrorMessage(error) ?? t("loadFailed")}
                        </p>
                    ) : results.length === 0 ? (
                        <p className="p-3 text-body-02-regular text-text-secondary">{t("empty")}</p>
                    ) : (
                        results.map((item) => (
                            <button
                                key={item.exhibitId}
                                type="button"
                                onClick={() => add(item)}
                                disabled={selectedIds.has(item.exhibitId)}
                                className="flex w-full items-center justify-between px-3 py-2 text-left text-body-02-regular hover:bg-gray-50 disabled:opacity-40"
                            >
                                <span className="truncate">{item.title}</span>
                                <Plus className="h-4 w-4 shrink-0" />
                            </button>
                        ))
                    )}
                </div>
            )}

            <div className="flex flex-col gap-1.5">
                <span className="text-body-03-regular text-text-secondary">{t("selectedCount", { count: selected.length })}</span>
                {selected.length === 0 ? (
                    <p className="rounded-md border border-dashed border-gray-200 p-3 text-center text-body-02-regular text-text-tertiary">
                        {t("selectedEmpty")}
                    </p>
                ) : (
                    <ul className="flex flex-col gap-1">
                        {selected.map((s) => (
                            <li key={s.exhibitId} className="flex items-center justify-between rounded-md border border-gray-100 px-3 py-2 text-body-02-regular">
                                <span className="truncate">{s.title}</span>
                                <button type="button" onClick={() => remove(s.exhibitId)} className="text-text-secondary hover:text-red-500">
                                    <X className="h-4 w-4" />
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}