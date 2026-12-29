import type {
    ExhibitImportError,
    ExhibitImportPreviewRow,
    ImportRowStatus,
} from "@/entities/exhibit/model/types";
import { keywordNamesOf, type Keyword, type KeywordType } from "@/entities/keyword/model/types";

export const KEYWORD_NAME_SEPARATOR = ",";

export const KEYWORD_FIELDS = [
    { field: "genres", type: "GENRE" },
    { field: "styles", type: "STYLE" },
] as const satisfies readonly { field: keyof ExhibitImportPreviewRow; type: KeywordType }[];

export type KeywordField = (typeof KEYWORD_FIELDS)[number]["field"];

export interface ExcludedKeyword {
    row: number;
    field: KeywordField;
    name: string;
}

interface KeywordSeparationSource {
    rows: ExhibitImportPreviewRow[];
    errors: ExhibitImportError[];
    duplicateRows: number[];
}

const normalizeName = (name: string) => name.replace(/\s+/g, "");

const cellKey = (row: number, field: string | null) => `${row}:${field ?? ""}`;

export const splitKeywordNames = (text: string | null): string[] =>
    (text ?? "")
        .split(KEYWORD_NAME_SEPARATOR)
        .map((name) => name.trim())
        .filter(Boolean);

export const joinKeywordNames = (names: string[]): string | null => names.join(KEYWORD_NAME_SEPARATOR) || null;

export const separateUnknownKeywords = (
    { rows, errors, duplicateRows }: KeywordSeparationSource,
    keywords: Keyword[],
) => {
    const registeredByField = new Map(
        KEYWORD_FIELDS.map(({ field, type }) => [
            field,
            new Map(keywordNamesOf(keywords, type).map((name) => [normalizeName(name), name])),
        ]),
    );
    const excluded: ExcludedKeyword[] = [];
    const cleanedCells = new Set<string>();

    const cleanedRows = rows.map((row) => {
        const cleaned = { ...row };
        for (const { field } of KEYWORD_FIELDS) {
            const registered = registeredByField.get(field);
            const kept = new Set<string>();
            for (const name of splitKeywordNames(row[field])) {
                const registeredName = registered?.get(normalizeName(name));
                if (registeredName) {
                    kept.add(registeredName);
                    continue;
                }
                excluded.push({ row: row.rowNumber, field, name });
                cleanedCells.add(cellKey(row.rowNumber, field));
            }
            cleaned[field] = joinKeywordNames([...kept]);
        }
        return cleaned;
    });

    const remainingErrors = errors.filter((error) => !cleanedCells.has(cellKey(error.row, error.field)));
    const invalidRows = new Set(remainingErrors.map((error) => error.row));
    const duplicateRowSet = new Set(duplicateRows);
    const cleanedRowNumbers = new Set(excluded.map((item) => item.row));

    const statusOf = (rowNumber: number): ImportRowStatus => {
        if (invalidRows.has(rowNumber)) return "INVALID";
        return duplicateRowSet.has(rowNumber) ? "DUPLICATE" : "VALID";
    };

    return {
        rows: cleanedRows.map((row) =>
            cleanedRowNumbers.has(row.rowNumber) ? { ...row, status: statusOf(row.rowNumber) } : row,
        ),
        errors: remainingErrors,
        excluded,
    };
};
