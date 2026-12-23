
"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/shared/lib/cn";

export interface DropdownOption<T extends string> {
    value: T | undefined;
    label: string;
}

interface FilterDropdownProps<T extends string> {
    placeholder: string;
    options: DropdownOption<T>[];
    value: T | undefined;
    onChange: (value: T | undefined) => void;
    disabled?: boolean;
    className?: string;
    id?: string;
    "aria-labelledby"?: string;
}

export function FilterDropdown<T extends string>({
    placeholder,
    options,
    value,
    onChange,
    disabled = false,
    className,
    id,
    "aria-labelledby": labelledBy,
}: FilterDropdownProps<T>) {
    const valueId = useId();
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        const handleClickOutside = (event: MouseEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [open]);

    const selected = options.find((option) => option.value === value);
    const hasSelection = selected !== undefined && selected.value !== undefined;
    const displayLabel = hasSelection ? selected.label : placeholder;

    return (
        <div ref={rootRef} className={cn("relative w-40", className)}>
            <button
                type="button"
                id={id}
                // 라벨만 연결하면 고른 값이 읽히지 않아 값도 이름에 넣는다
                aria-labelledby={labelledBy && `${labelledBy} ${valueId}`}
                disabled={disabled}
                onClick={() => setOpen((prev) => !prev)}
                className="flex w-full items-center justify-between rounded-md border border-gray-200 bg-white px-3 py-2 text-body-02-regular hover:bg-gray-50 disabled:cursor-not-allowed
  disabled:opacity-40"
            >
                <span id={valueId} className={hasSelection ? "text-text-primary" : "text-text-secondary"}>{displayLabel}</span>
                <ChevronDown className={`h-4 w-4 text-text-secondary transition-transform ${open ? "rotate-180" : ""}`} />
            </button>
            {open && (
                <ul className="absolute left-0 top-full z-10 mt-1 max-h-60 w-full overflow-auto rounded-md border border-gray-200 bg-white shadow-md">
                    {options.map((option) => {
                        const isSelected = option.value === value;
                        return (
                            <li key={option.label}>
                                <button
                                    type="button"
                                    onClick={() => { onChange(option.value); setOpen(false); }}
                                    className={`flex w-full items-center justify-between px-3 py-2 text-left text-body-02-regular hover:bg-gray-50 ${isSelected ? "text-text-primary" :
                                        "text-text-secondary"}`}
                                >
                                    <span>{option.label}</span>
                                    {isSelected && <Check className="h-4 w-4" />}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}