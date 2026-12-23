"use client";

import { useEffect, useRef, useState } from "react";
import { Calendar } from "lucide-react";
import { useTranslations } from "next-intl";
import { DayPicker, type DateRange } from "react-day-picker";
import "react-day-picker/style.css";

interface DateRangePickerProps {
    startDate: string | undefined;
    endDate: string | undefined;
    onChange: (range: { startDate: string | undefined; endDate: string | undefined }) => void;
}

const toDate = (value: string | undefined): Date | undefined => {
    if (!value) return undefined;
    const [year, month, day] = value.split("-").map(Number);
    if (!year || !month || !day) return undefined;
    return new Date(year, month - 1, day);
};

const toISODate = (date: Date | undefined): string | undefined => {
    if (!date) return undefined;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const day = String(date.getDate()).padStart(2, "0")
    return `${year}-${month}-${day}`;
};

const formatLabel = (start: string | undefined, end: string | undefined): string | null => {
    if (!start && !end) return null;
    if (start && end) return `${start} ~ ${end}`;
    if (start) return `${start} ~`;
    return `~ ${end}`;
}

export function DateRangePicker({ startDate, endDate, onChange }: DateRangePickerProps) {
    const t = useTranslations("common");
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        const handlerMouseDown = (event: MouseEvent) => {
            if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handlerMouseDown);
        return () => document.removeEventListener("mousedown", handlerMouseDown);
    }, [open]);

    const selected: DateRange | undefined =
        startDate || endDate ? { from: toDate(startDate), to: toDate(endDate) } : undefined;

    const handleSelect = (range: DateRange | undefined) => {
        onChange({
            startDate: toISODate(range?.from),
            endDate: toISODate(range?.to),
        });
    };

    return (
        <div ref={rootRef} className="relative">
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-2 text-body-02-regular hover:bg-gray-50"
            >
                <Calendar className="h-4 w-4" />
                <span>{formatLabel(startDate, endDate) ?? t("selectPeriod")}</span>
            </button>
            {open && (
                <div
                    className="absolute left-0 z-10 mt-1 rounded-md border border-gray-200 bg-white p-3 shadow-lg"
                >
                    <DayPicker
                        mode="range"
                        selected={selected}
                        onSelect={handleSelect}
                        numberOfMonths={2}
                    />
                </div>
            )}
        </div>
    );
}
