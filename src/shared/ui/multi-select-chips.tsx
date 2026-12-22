"use client";

import { ChevronDown, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

interface MultiSelectsProps {
    options: string[];
    value: string[];
    onChange: (value: string[]) => void;
    placeholder?: string;
}

export function MultiSelectChips({
    options,
    value,
    onChange,
    placeholder,
}: MultiSelectsProps) {
    const t = useTranslations("common");
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        const handle = (event: MouseEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
        };
        document.addEventListener("mousedown", handle);
        return () => document.removeEventListener("mousedown", handle);
    }, [open]);

    const available = options.filter((o) => !value.includes(o));

    const add = (option: string) => {
        onChange([...value, option]);
        setOpen(false);
    };

    const remove = (option: string) => {
        onChange(value.filter((v) => v !== option));
    };


    return (
        <div ref={rootRef} className="flex flex-col gap-2">
            <div className="relative">
                <button
                    type="button"
                    onClick={() => setOpen((prev) => !prev)}
                    className="flex w-full items-center justify-between rounded-md border border-gray-200 bg-white px-3 py-2 text-body-02-regular hover:bg-gray-50"
                >
                    <span className="text-text-secondary">{placeholder ?? t("selectPlaceholder")}</span>
                    <ChevronDown
                        className={`h-4 w-4 text-text-secondary transition-transform ${open ? "rotate-180" : ""}`}
                    />
                </button>
                {open && available.length > 0 && (
                    <ul className="absolute left-0 top-full z-10 mt-1 max-h-60 w-full overflow-auto rounded-md border border-gray-200 bg-white shadow-md">
                        {available.map((option) => (
                            <li key={option}>
                                <button
                                    type="button"
                                    onClick={() => add(option)}
                                    className="w-full px-3 py-2 text-left text-body-02-regular text-text-primary hover:bg-gray-50"
                                >
                                    {option}
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
                {open && available.length === 0 && (
                    <div className="absolute left-0 top-full z-10 mt-1 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-body-03-regular text-text-secondary shadow-md">
                        {t("allSelected")}
                    </div>
                )}
            </div>
            {value.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {value.map((item) => (
                        <button
                            key={item}
                            type="button"
                            onClick={() => remove(item)}
                            className="flex items-center gap-1 rounded-full bg-primary-100 px-3 py-1 text-body-03-regular text-primary-300 hover:bg-primary-200"
                        >
                            <span>{item}</span>
                            <X className="h-3 w-3" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}