"use client";

import { useId, useState } from "react";
import { Calendar } from "lucide-react";
import { useTranslations } from "next-intl";
import { DayPicker, type DateRange } from "react-day-picker";
import "react-day-picker/style.css";

interface DateRangePickerProps {
    startDate: string | undefined;
    endDate: string | undefined;
    onChange: (range: { startDate: string | undefined; endDate: string | undefined }) => void;
    id?: string;
    "aria-labelledby"?: string;
    "aria-describedby"?: string;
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

export function DateRangePicker({
    startDate,
    endDate,
    onChange,
    id,
    "aria-labelledby": labelledBy,
    "aria-describedby": describedBy,
}: DateRangePickerProps) {
    const t = useTranslations("common");
    const [open, setOpen] = useState(false);
    const popoverId = useId();
    const valueId = useId();

    const selected: DateRange | undefined =
        startDate || endDate ? { from: toDate(startDate), to: toDate(endDate) } : undefined;

    const handleSelect = (range: DateRange | undefined) => {
        onChange({
            startDate: toISODate(range?.from),
            endDate: toISODate(range?.to),
        });
    };

    return (
        <div>
            <button
                type="button"
                id={id}
                // 라벨만 연결하면 고른 기간이 읽히지 않아 값도 이름에 넣는다
                aria-labelledby={labelledBy && `${labelledBy} ${valueId}`}
                aria-describedby={describedBy}
                popoverTarget={popoverId}
                className="flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-2 text-body-02-regular hover:bg-gray-50"
            >
                <Calendar className="h-4 w-4" />
                <span id={valueId}>{formatLabel(startDate, endDate) ?? t("selectPeriod")}</span>
            </button>
            {/* popover는 최상위 레이어에 그려져 팝업의 스크롤 영역에 잘리지 않는다. w-max는 두 달을 한 줄로 유지한다 */}
            <div
                id={popoverId}
                popover="auto"
                onBeforeToggle={(event) => setOpen(event.newState === "open")}
                className="mx-auto my-1 w-max max-w-[100vw] rounded-md border border-gray-200 bg-white p-3 shadow-lg [position-anchor:auto] [position-area:bottom_span-right] [position-try-fallbacks:flip-block,flip-inline,flip-block_flip-inline]"
            >
                {open && (
                    <DayPicker
                        mode="range"
                        selected={selected}
                        onSelect={handleSelect}
                        numberOfMonths={2}
                    />
                )}
            </div>
        </div>
    );
}
