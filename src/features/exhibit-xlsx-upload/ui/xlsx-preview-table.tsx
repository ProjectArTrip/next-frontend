"use client";

import { Check, Pencil, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, type KeyboardEvent } from "react";
import { Controller, type Control, type UseFormRegister, type UseFormSetValue } from "react-hook-form";
import type {
    ExhibitDraft,
    ExhibitImportError,
    ExhibitImportPreviewRow,
    ImportRowStatus,
} from "@/entities/exhibit/model/types";
import { keywordNamesOf, type Keyword } from "@/entities/keyword/model/types";
import { KEYWORD_FIELDS } from "@/features/exhibit-xlsx-upload/lib/separate-unknown-keywords";
import type { ImportDraftForm } from "@/features/exhibit-xlsx-upload/model/import-draft-form";
import { KeywordCellSelect } from "@/features/exhibit-xlsx-upload/ui/keyword-cell-select";
import type messages from "@/shared/i18n/messages/ko.json";
import { cn } from "@/shared/lib/cn";

type ColumnKey = keyof typeof messages.exhibitImport.columns;
type DraftField = Exclude<keyof ExhibitDraft, "rowNumber">;

interface ColumnDef {
    field: DraftField;
    label: ColumnKey;
    width: number;
}

export const COLUMNS: ColumnDef[] = [
    { field: "title", label: "title", width: 180 },
    { field: "description", label: "description", width: 240 },
    { field: "startDate", label: "startDate", width: 120 },
    { field: "endDate", label: "endDate", width: 120 },
    { field: "region", label: "region", width: 110 },
    { field: "city", label: "city", width: 110 },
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

export const COLUMN_LABEL_BY_FIELD: ReadonlyMap<string, ColumnKey> = new Map(
    COLUMNS.map((col) => [col.field, col.label]),
);

const ROW_NUMBER_WIDTH = 64;
const TOTAL_WIDTH = ROW_NUMBER_WIDTH + COLUMNS.reduce((sum, col) => sum + col.width, 0);

const ROW_STATUS_CLASS: Record<ImportRowStatus, string> = {
    VALID: "",
    INVALID: "bg-red-50",
    DUPLICATE: "text-text-secondary",
};

const cellKey = (row: number, field: string) => `${row}:${field}`;

const ARROW_STEPS: Readonly<Partial<Record<string, readonly [number, number]>>> = {
    ArrowUp: [-1, 0],
    ArrowDown: [1, 0],
    ArrowLeft: [0, -1],
    ArrowRight: [0, 1],
};

const focusCell = (from: HTMLElement, rowIndex: number, colIndex: number) => {
    const target = from.closest("tbody")?.querySelector<HTMLElement>(`[data-cell="${rowIndex}:${colIndex}"]`);
    target?.focus();
    return Boolean(target);
};

const handleKeywordKeyDown = (event: KeyboardEvent<HTMLButtonElement>, rowIndex: number, colIndex: number) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const step = ARROW_STEPS[event.key];
    if (step && focusCell(event.currentTarget, rowIndex + step[0], colIndex + step[1])) event.preventDefault();
};

type CellName = `rows.${number}.${DraftField}`;

interface CellPosition {
    key: string;
    name: CellName;
    rowIndex: number;
    colIndex: number;
    locked: boolean;
    editing: boolean;
}

interface CsvPreviewTableProps {
    rows: ExhibitImportPreviewRow[];
    errors: ExhibitImportError[];
    keywords: Keyword[];
    control: Control<ImportDraftForm>;
    register: UseFormRegister<ImportDraftForm>;
    setValue: UseFormSetValue<ImportDraftForm>;
}

export function CsvPreviewTable({ rows, errors, keywords, control, register, setValue }: CsvPreviewTableProps) {
    const t = useTranslations("exhibitImport.columns");
    const tImport = useTranslations("exhibitImport");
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

    const cancelEdit = (key: string, name: CellName) => {
        setValue(name, editingCells.get(key) ?? "");
        endEdit(key);
    };

    const handleCellKeyDown = (event: KeyboardEvent<HTMLInputElement>, cell: CellPosition) => {
        if (event.nativeEvent.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
        const input = event.currentTarget;
        const { key, name, rowIndex, colIndex, locked, editing } = cell;

        const move = (rowStep: number, colStep: number) => {
            if (!focusCell(input, rowIndex + rowStep, colIndex + colStep)) return;
            event.preventDefault();
            if (editing) endEdit(key);
        };

        if (event.shiftKey && event.key.startsWith("Arrow")) return;

        switch (event.key) {
            case "ArrowUp":
                move(-1, 0);
                return;
            case "ArrowDown":
                move(1, 0);
                return;
            case "ArrowLeft":
                if (locked || input.selectionEnd === 0) move(0, -1);
                return;
            case "ArrowRight":
                if (locked || input.selectionStart === input.value.length) move(0, 1);
                return;
            case "Enter":
                event.preventDefault();
                if (locked) {
                    startEdit(key, input);
                    return;
                }
                if (editing) endEdit(key);
                move(1, 0);
                return;
            case "F2":
                event.preventDefault();
                if (locked) startEdit(key, input);
                else if (editing) endEdit(key);
                return;
            case "Escape":
                if (!editing) return;
                event.preventDefault();
                cancelEdit(key, name);
                return;
            default:
                if (locked && (event.key.length === 1 || event.key === "Process")) {
                    startEdit(key, input);
                    input.readOnly = false;
                    setValue(name, "");
                }
        }
    };

    if (rows.length === 0) return null;

    const errorByCell = new Map(
        errors.flatMap((error) => (error.field ? [[cellKey(error.row, error.field), error.message] as const] : [])),
    );

    const optionsByField = new Map<DraftField, string[]>(
        KEYWORD_FIELDS.map(({ field, type }) => [field, keywordNamesOf(keywords, type)]),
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
                            <th
                                key={col.field}
                                data-col={col.field}
                                style={{ width: col.width }}
                                className="px-3 py-2 text-left font-medium"
                            >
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
                            {COLUMNS.map((col, colIndex) => {
                                const key = cellKey(row.rowNumber, col.field);
                                const name = `rows.${index}.${col.field}` as const;
                                const message = errorByCell.get(key);
                                const editing = editingCells.has(key);
                                const locked = Boolean(row[col.field]) && !message && !editing;
                                const keywordOptions = optionsByField.get(col.field);
                                if (keywordOptions) {
                                    return (
                                        <td key={col.field} className="px-1 py-1">
                                            <Controller
                                                control={control}
                                                name={name}
                                                render={({ field }) => (
                                                    <KeywordCellSelect
                                                        label={t(col.label)}
                                                        options={keywordOptions}
                                                        value={field.value ?? null}
                                                        onChange={field.onChange}
                                                        message={message}
                                                        cellId={`${index}:${colIndex}`}
                                                        onKeyDown={(event) => handleKeywordKeyDown(event, index, colIndex)}
                                                    />
                                                )}
                                            />
                                        </td>
                                    );
                                }
                                return (
                                    <td key={col.field} className="relative px-1 py-1">
                                        <input
                                            {...register(name)}
                                            readOnly={locked}
                                            data-cell={`${index}:${colIndex}`}
                                            onKeyDown={(event) =>
                                                handleCellKeyDown(event, {
                                                    key,
                                                    name,
                                                    rowIndex: index,
                                                    colIndex,
                                                    locked,
                                                    editing,
                                                })
                                            }
                                            placeholder={tImport("emptyCell")}
                                            aria-invalid={message ? true : undefined}
                                            title={message}
                                            className={cn(
                                                "w-full rounded border px-2 py-1 placeholder:text-sub-red",
                                                message
                                                    ? "border-sub-red bg-white text-text-primary"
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
                                                    onClick={() => cancelEdit(key, name)}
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