"use client";

import { Check, Pencil, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import type { UseFormRegister, UseFormSetValue } from "react-hook-form";
import type {
    ExhibitDraft,
    ExhibitImportError,
    ExhibitImportPreviewRow,
    ImportRowStatus,
} from "@/entities/exhibit/model/types";
import type { ImportDraftForm } from "@/features/exhibit-xlsx-upload/model/import-draft-form";
import type messages from "@/shared/i18n/messages/ko.json";
import { cn } from "@/shared/lib/cn";

type ColumnKey = keyof typeof messages.exhibitImport.columns;
type DraftField = Exclude<keyof ExhibitDraft, "rowNumber">;

interface ColumnDef {
    field: DraftField;
    label: ColumnKey;
    width: number;
}

const COLUMNS: ColumnDef[] = [
    { field: "title", label: "title", width: 180 },
    { field: "description", label: "description", width: 240 },
    { field: "startDate", label: "startDate", width: 120 },
    { field: "endDate", label: "endDate", width: 120 },
    { field: "country", label: "country", width: 110 },
    { field: "region", label: "region", width: 110 },
    { field: "exhibitHallName", label: "hall", width: 160 },
    { field: "genres", label: "genres", width: 160 },
    { field: "styles", label: "styles", width: 160 },
    { field: "ticketUrl", label: "ticketUrl", width: 180 },
    { field: "posterUrl", label: "posterUrl", width: 180 },
    { field: "latitude", label: "latitude", width: 110 },
    { field: "longitude", label: "longitude", width: 110 },
    { field: "phone", label: "phone", width: 130 },
    { field: "openingHours", label: "openingHours", width: 180 },
    { field: "address", label: "address", width: 240 },
];

const ROW_NUMBER_WIDTH = 64;
const TOTAL_WIDTH = ROW_NUMBER_WIDTH + COLUMNS.reduce((sum, col) => sum + col.width, 0);

const ROW_STATUS_CLASS: Record<ImportRowStatus, string> = {
    VALID: "",
    INVALID: "bg-red-50",
    DUPLICATE: "text-text-secondary",
};

const cellKey = (row: number, field: string) => `${row}:${field}`;

interface CsvPreviewTableProps {
    rows: ExhibitImportPreviewRow[];
    errors: ExhibitImportError[];
    register: UseFormRegister<ImportDraftForm>;
    setValue: UseFormSetValue<ImportDraftForm>;
}

export function CsvPreviewTable({ rows, errors, register, setValue }: CsvPreviewTableProps) {
    const t = useTranslations("exhibitImport.columns");
    const tImport = useTranslations("exhibitImport");
    // 칸 키 -> 수정을 시작할 때의 값. 취소하면 이 값으로 되돌린다
    const [editingCells, setEditingCells] = useState<ReadonlyMap<string, string>>(new Map());

    const startEdit = (key: string, input: HTMLInputElement) => {
        setEditingCells((prev) => new Map(prev).set(key, input.value));
        input.focus();
    };

    const endEdit = (key: string) => {
        setEditingCells((prev) => {
            const next = new Map(prev);
            next.delete(key);
            return next;
        });
    };

    if (rows.length === 0) return null;

    const errorByCell = new Map(
        errors.flatMap((error) => (error.field ? [[cellKey(error.row, error.field), error.message] as const] : [])),
    );

    return (
        <div className="overflow-x-auto rounded-md border border-gray-100">
            <table
                className="w-full table-fixed border-collapse text-body-03-regular"
                style={{ minWidth: `${TOTAL_WIDTH}px` }}
            >
                <thead>
                    <tr className="border-b border-gray-100 text-text-secondary">
                        <th style={{ width: ROW_NUMBER_WIDTH }} className="px-3 py-2 text-left font-medium">
                            {t("rowNumber")}
                        </th>
                        {COLUMNS.map((col) => (
                            <th key={col.field} style={{ width: col.width }} className="px-3 py-2 text-left font-medium">
                                {t(col.label)}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, index) => (
                        <tr
                            key={row.rowNumber}
                            className={cn("border-b border-gray-50 text-text-primary last:border-0", ROW_STATUS_CLASS[row.status])}
                        >
                            <td className="px-3 py-2 text-text-secondary">{row.rowNumber}</td>
                            {COLUMNS.map((col) => {
                                const key = cellKey(row.rowNumber, col.field);
                                const name = `rows.${index}.${col.field}` as const;
                                const message = errorByCell.get(key);
                                const editing = editingCells.has(key);
                                const locked = Boolean(row[col.field]) && !message && !editing;
                                return (
                                    <td key={col.field} className="relative px-1 py-1">
                                        <input
                                            {...register(name)}
                                            readOnly={locked}
                                            placeholder={tImport("emptyCell")}
                                            aria-invalid={message ? true : undefined}
                                            title={message}
                                            className={cn(
                                                "w-full rounded border px-2 py-1 placeholder:text-red-400",
                                                message
                                                    ? "border-red-500 bg-white text-text-primary"
                                                    : "border-transparent bg-white text-text-primary placeholder-shown:border-gray-100",
                                                locked && "bg-gray-50 pr-8 text-text-secondary",
                                                editing && (message ? "pr-14" : "border-gray-100 pr-14"),
                                            )}
                                        />
                                        {locked && (
                                            <button
                                                type="button"
                                                aria-label={tImport("cellEdit.start")}
                                                onClick={(event) => {
                                                    const input = event.currentTarget.parentElement?.querySelector("input");
                                                    if (input) startEdit(key, input);
                                                }}
                                                className="absolute right-1 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center text-text-tertiary hover:text-text-primary"
                                            >
                                                <Pencil className="h-3.5 w-3.5" />
                                            </button>
                                        )}
                                        {editing && (
                                            <div className="absolute inset-y-0 right-1 flex items-center">
                                                <button
                                                    type="button"
                                                    aria-label={tImport("cellEdit.confirm")}
                                                    onClick={() => endEdit(key)}
                                                    className="flex h-6 w-6 items-center justify-center text-text-tertiary hover:text-text-primary"
                                                >
                                                    <Check className="h-3.5 w-3.5" />
                                                </button>
                                                <button
                                                    type="button"
                                                    aria-label={tImport("cellEdit.cancel")}
                                                    onClick={() => {
                                                        setValue(name, editingCells.get(key) ?? "");
                                                        endEdit(key);
                                                    }}
                                                    className="flex h-6 w-6 items-center justify-center text-text-tertiary hover:text-text-primary"
                                                >
                                                    <X className="h-3.5 w-3.5" />
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}