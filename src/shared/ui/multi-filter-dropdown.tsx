"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export interface MultiOption<T extends string> {
    value: T;
    label: string;
}

interface MultiFilterDropdownProps<T extends string> {
    placeholder: string;
    options: MultiOption<T>[];
    value: T[];
    onChange: (value: T[]) => void;
}

export function MultiFilterDropdown<T extends string>({
    placeholder,
    options,
    value,
    onChange,
}: MultiFilterDropdownProps<T>) {
    const [open, setOpen] = useState(false)
    const rootRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!open) return;
        const handle = (event: MouseEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handle);
        return () => document.removeEventListener("mousedown", handle);
    }, [open]);

    const toggle = (option: T) => {
        if (value.includes(option)) {
            onChange(value.filter((v) => v !== option));
        } else {
            onChange([...value, option]);
        }
    };

    const hasSelection = value.length > 0;
    const buttonLabel = hasSelection ? `${placeholder} (${value.length})` : placeholder;

    return (
        <div ref={rootRef} className="relative">
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                className="flex w-40 items-center justify-between rounded-md border border-gray-200 bg-white px-3 py-2 text-body-02-regular hover:bg-gray-50"
            >
                <span className={hasSelection ? "text-text-primary font-medium" : "text-text-secondary"}>
                    {buttonLabel}
                </span>
                <ChevronDown
                    className={`h-4 w-4 text-text-secondary transition-transform ${open ? "rotate-180" : ""} `}
                />
            </button>
            {open && (
                <ul className="absolute left-0 top-full z-10 mt-1 max-h-60 w-full overflow-auto rounded-md border border-gray-200 bg-white shadow-md">
                    {options.map((option) => {
                        const isSelected = value.includes(option.value);
                        return (
                            <li key={option.value}>
                                <button
                                    type="button"
                                    onClick={() => toggle(option.value)}
                                    className={`flex w-full items-center justify-between px-3 py-2 text-left text-body-02-regular hover:bg-gray-50 ${isSelected ? "text-text-primary font-medium" : "text-text-secondary"}`}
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