"use client";

import { ExhibitStatus } from "@/entities/exhibit/model/types";
import { ExhibitListFilters } from "@/features/exhibit-list/model/use-exhibit-list-query";
import { X } from "lucide-react";

const STATUS_LABELS: Record<ExhibitStatus, string> = {
    UPCOMING: "예정",
    ONGOING: "진행 중",
    ENDING_SOON: "마감 임박",
    FINISHED: "종료"
};

interface ChipDef {
    key: keyof ExhibitListFilters;
    label: string;
    value?: string;
}

const collectChips = (filters: ExhibitListFilters): ChipDef[] => {
    const chips: ChipDef[] = [];
    if (filters.keyword) chips.push({ key: "keyword", label: `검색: ${filters.keyword}` });
    filters.status.forEach((s) => chips.push({ key: "status", value: s, label: STATUS_LABELS[s] }));
    if (filters.country) chips.push({ key: "country", label: `국가: ${filters.country}` });
    if (filters.region) chips.push({ key: "region", label: `지역: ${filters.region}` });
    filters.genre.forEach((g) => chips.push({ key: "genre", value: g, label: g }));
    if (filters.startDate) chips.push({ key: "startDate", label: `시작: ${filters.startDate}` });
    if (filters.endDate) chips.push({ key: "endDate", label: `종료: ${filters.endDate}` });
    return chips;
};

interface ActiveFilterChipsProps {
    filters: ExhibitListFilters;
    onRemove: (key: keyof ExhibitListFilters, value?: string) => void;
    onReset: () => void;
}

export function ActiveFilterChips({ filters, onRemove, onReset }: ActiveFilterChipsProps) {
    const chips = collectChips(filters);
    if (chips.length === 0) return null;

    return (
        <div className="flex flex-wrap items-center gap-2">
            {chips.map((chip) => (
                <button
                    type="button"
                    key={`${chip.key}:${chip.value ?? "-"}`}
                    onClick={() => onRemove(chip.key, chip.value)}
                    className="flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-body-03-regular text-gray-700 hover:bg-gray-200"
                >
                    <span>{chip.label}</span>
                    <X className="h-3 w-3" />
                </button>
            ))}
            <button
                type="button"
                onClick={onReset}
                className="text-body-03-regular text-gray-500 underline underline-offset-2 hover:text-gray-800"
            >
                초기화
            </button>
        </div>
    );
}