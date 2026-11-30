
"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface PageSizeSelectorProps {
    value: number;
    options: readonly number[];
    onChange: (value: number) => void;
    formatLabel?: (size: number) => string;
}

const defaultFormat = (size: number) => `${size}개씩 보기`;

export function PageSizeSelector({
    value,
    options,
    onChange,
    formatLabel = defaultFormat,
}: PageSizeSelectorProps) {
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        const handleMouseDown = (event: MouseEvent) => {
            if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
        };
        document.addEventListener("mousedown", handleMouseDown);
        return () => document.removeEventListener("mousedown", handleMouseDown);
    }, [open]);

    return (
        <div ref={rootRef} className="relative">
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-2 text-body-02-regular hover:bg-gray-50"
            >
                <span>{formatLabel(value)}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
            </button>
            {open && (
                <ul className="absolute right-0 z-10 mt-1 min-w-full rounded-md border border-gray-200 bg-white shadow-lg">
                    {options.map((size) => (
                        <li key={size}>
                            <button
                                type="button"
                                onClick={() => { onChange(size); setOpen(false); }}
                                className={`block w-full whitespace-nowrap px-3 py-2 text-left text-body-02-regular hover:bg-gray-50 ${size === value ? "bg-gray-50 font-medium" : ""}`}
                            >
                                {formatLabel(size)}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
