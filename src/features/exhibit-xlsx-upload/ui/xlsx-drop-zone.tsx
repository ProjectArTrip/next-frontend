"use client";

import { X } from "lucide-react";
import { useRef, useState } from "react";
import { useTranslations } from "next-intl";

const XLSX_EXTENSION = ".xlsx";
const XLSX_ACCEPT = `${XLSX_EXTENSION},application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`;

interface CsvDropZoneProps {
    file: File | null;
    onFileSelect: (file: File | null) => void;
}

export function CsvDropZone({ file, onFileSelect }: CsvDropZoneProps) {
    const t = useTranslations("exhibitImport.dropZone");
    const inputRef = useRef<HTMLInputElement>(null);
    const [error, setError] = useState<string | null>(null);
    const [dragOver, setDragOver] = useState(false);

    const validateAndSelect = (candidate: File | null) => {
        if (candidate && !candidate.name.toLowerCase().endsWith(XLSX_EXTENSION)) {
            setError(t("invalidType"));
            return;
        }
        setError(null);
        onFileSelect(candidate);
    };

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        validateAndSelect(event.target.files?.[0] ?? null);
    };

    const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setDragOver(false);
        validateAndSelect(event.dataTransfer.files?.[0] ?? null);
    };

    const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setDragOver(true);
    };

    const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setDragOver(false);
    };

    const handleClear = () => {
        validateAndSelect(null);
        // 같은 파일을 다시 골라도 change 이벤트가 나도록 input 값을 비운다
        if (inputRef.current) inputRef.current.value = "";
    };

    return (
        <div className="flex flex-col gap-2">
            <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className={`flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-6 py-10 text-center transition-colors
                ${dragOver ? "border-primary-300 bg-primary-50/40" : "border-gray-200 bg-white hover:bg-gray-50"}`}
            >
                <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="rounded-md border border-gray-200 bg-white px-6 py-2 text-body-02-regular text-text-primary hover:bg-gray-50"
                >
                    {t("select")}
                </button>
                <p className="text-body-03-regular text-text-secondary">{t("hint")}</p>
                <input
                    ref={inputRef}
                    type="file"
                    accept={XLSX_ACCEPT}
                    onChange={handleInputChange}
                    className="hidden"
                />
            </div>

            {file && (
                <div className="flex items-center justify-between rounded-md border border-gray-100 bg-gray-50 px-3 py-2 text-body-02-regular">
                    <span className="truncate">{file.name}</span>
                    <button
                        type="button"
                        onClick={handleClear}
                        className="rounded-full p-1 hover:bg-gray-200"
                        aria-label={t("remove")}
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>
            )}
            {error && <p className="text-body-03-regular text-red-500">{error}</p>}
        </div>
    );
}