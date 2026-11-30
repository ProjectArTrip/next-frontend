"use client";

import { Search } from "lucide-react";

interface ExhibitSearchInputProps {
    value: string;
    onChange: (value: string) => void;
    onSubmit: () => void;
}

export function ExhibitSearchInput({ value, onChange, onSubmit }: ExhibitSearchInputProps) {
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
                    placeholder="검색어를 입력하세요."
                    className="w-full rounded-md border border-gray-200 bg-white py-2.5 pl-10 pr-3 text-body-02-regular outline-none focus:border-primary-300"
                />
            </div>
            <p className="text-body-03-regular text-text-secondary">
                한글/영문 1글자 이상 입력 시 결과가 노출됩니다.
            </p>

        </form>
    )
}