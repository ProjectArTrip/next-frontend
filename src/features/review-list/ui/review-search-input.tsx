"use client";

import { Search } from "lucide-react";
import { useTranslations } from "next-intl";

interface ReviewSearchInputProps {
    value: string;
    onChange: (value: string) => void;
    onSubmit: () => void;
}

export function ReviewSearchInput({ value, onChange, onSubmit }: ReviewSearchInputProps) {
    const t = useTranslations("review.list");

    return (
        <form
            onSubmit={(event) => {
                event.preventDefault();
                onSubmit();
            }}
            className="flex flex-col gap-1.5"
        >
            <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
                <input
                    type="text"
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    placeholder={t("searchPlaceholder")}
                    className="w-full rounded-md border border-gray-200 bg-white py-2.5 pl-10 pr-3 text-body-02-regular outline-none focus:border-primary-300"
                />
            </div>
        </form>
    );
}