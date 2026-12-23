"use client";

import { useTranslations } from "next-intl";
import { ExhibitListFilters } from "@/features/exhibit-list/model/use-exhibit-list-query";
import { X } from "lucide-react";

interface ChipDef {
    key: keyof ExhibitListFilters;
    label: string;
    value?: string;
}

const collectChips = (
    filters: ExhibitListFilters,
    t: ReturnType<typeof useTranslations<"exhibit.filter">>,
): ChipDef[] => {
    const chips: ChipDef[] = [];
    if (filters.keyword) chips.push({ key: "keyword", label: t("chips.keyword", { value: filters.keyword }) });
    filters.status.forEach((s) => chips.push({ key: "status", value: s, label: t(`status.${s}`) }));
    if (filters.country) chips.push({ key: "country", label: t("chips.country", { value: filters.country }) });
    if (filters.region) chips.push({ key: "region", label: t("chips.region", { value: filters.region }) });
    filters.genre.forEach((g) => chips.push({ key: "genre", value: g, label: g }));
    if (filters.startDate) chips.push({ key: "startDate", label: t("chips.startDate", { value: filters.startDate }) });
    if (filters.endDate) chips.push({ key: "endDate", label: t("chips.endDate", { value: filters.endDate }) });
    return chips;
};

interface ActiveFilterChipsProps {
    filters: ExhibitListFilters;
    onRemove: (key: keyof ExhibitListFilters, value?: string) => void;
    onReset: () => void;
}

export function ActiveFilterChips({ filters, onRemove, onReset }: ActiveFilterChipsProps) {
    const t = useTranslations("exhibit.filter");
    const tCommon = useTranslations("common");
    const chips = collectChips(filters, t);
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
                {tCommon("reset")}
            </button>
        </div>
    );
}