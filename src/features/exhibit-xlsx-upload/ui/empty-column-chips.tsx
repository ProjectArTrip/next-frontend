"use client";

import { useTranslations } from "next-intl";
import { useWatch, type Control } from "react-hook-form";
import type { ImportDraftForm } from "@/features/exhibit-xlsx-upload/model/import-draft-form";
import { COLUMNS } from "@/features/exhibit-xlsx-upload/ui/xlsx-preview-table";

interface EmptyColumnChipsProps {
    control: Control<ImportDraftForm>;
}

const scrollToColumn = (field: string) => {
    document
        .querySelector(`[data-col="${field}"]`)
        ?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
};

export function EmptyColumnChips({ control }: EmptyColumnChipsProps) {
    const t = useTranslations("exhibitImport");
    const tColumns = useTranslations("exhibitImport.columns");
    const watched = useWatch({ control, name: "rows" });
    const rows = Array.isArray(watched) ? watched : [];
    const chips = COLUMNS.map((col) => ({
        field: col.field,
        label: tColumns(col.label),
        count: rows.filter((row) => !row[col.field]).length,
    })).filter((chip) => chip.count > 0);

    if (chips.length === 0) return null;

    return (
        <ul aria-label={t("emptyCell")} className="flex flex-wrap items-center gap-2">
            {chips.map((chip) => (
                <li key={chip.field}>
                    <button
                        type="button"
                        onClick={() => scrollToColumn(chip.field)}
                        className="rounded-full border border-primary-300 bg-gray-0 px-3 py-1 text-body-03-regular text-primary-300 hover:bg-primary-100"
                    >
                        {t("emptyChip", { label: chip.label, count: chip.count })}
                    </button>
                </li>
            ))}
        </ul>
    );
}
