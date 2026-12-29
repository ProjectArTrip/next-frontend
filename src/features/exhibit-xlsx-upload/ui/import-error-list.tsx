"use client";

import { useTranslations } from "next-intl";
import type { ExhibitImportError } from "@/entities/exhibit/model/types";
import { COLUMN_LABEL_BY_FIELD } from "@/features/exhibit-xlsx-upload/ui/xlsx-preview-table";

export function ImportErrorList({ errors }: { errors: ExhibitImportError[] }) {
    const t = useTranslations("exhibitImport");
    const tColumns = useTranslations("exhibitImport.columns");
    if (errors.length === 0) return null;

    const fieldLabel = (field: string) => {
        const labelKey = COLUMN_LABEL_BY_FIELD.get(field);
        return labelKey ? tColumns(labelKey) : field;
    };

    return (
        <div className="flex flex-col gap-1 rounded-md border border-red-200 bg-red-50 px-4 py-3">
            <p className="text-body-02-regular font-bold text-red-500">{t("errorTitle", { count: errors.length })}</p>
            <ul className="flex flex-col gap-1 text-body-03-regular text-red-500">
                {errors.map((error, index) => (
                    <li key={`${error.row}-${error.field ?? ""}-${index}`}>
                        {t("errorRow", { row: error.row })} {error.field ? `[${fieldLabel(error.field)}] ` : ""}
                        {error.message}
                    </li>
                ))}
            </ul>
        </div>
    );
}
