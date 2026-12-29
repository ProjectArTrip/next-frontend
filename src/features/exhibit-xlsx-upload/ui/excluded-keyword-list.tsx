"use client";

import { useId } from "react";
import { useTranslations } from "next-intl";
import type { ExcludedKeyword } from "@/features/exhibit-xlsx-upload/lib/separate-unknown-keywords";

export function ExcludedKeywordList({ excluded }: { excluded: ExcludedKeyword[] }) {
    const t = useTranslations("exhibitImport.excludedKeywords");
    const tColumns = useTranslations("exhibitImport.columns");
    const titleId = useId();
    if (excluded.length === 0) return null;

    return (
        <div className="flex flex-col gap-1 rounded-md border border-gray-100 bg-sub-light-gray px-4 py-3">
            <p id={titleId} role="status" className="text-body-02-regular font-bold text-text-primary">
                {t("title", { count: excluded.length })}
            </p>
            <div role="region" aria-labelledby={titleId} tabIndex={0} className="max-h-40 overflow-y-auto">
                <ul className="flex flex-col gap-1 text-body-03-regular text-text-secondary">
                    {excluded.map((item, index) => (
                        <li key={`${item.row}-${item.field}-${item.name}-${index}`}>
                            {t("item", { row: item.row, field: tColumns(item.field), name: item.name })}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
