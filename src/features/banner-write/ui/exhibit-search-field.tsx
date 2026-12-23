"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useExhibitSearch, useSelectedExhibit } from "@/features/banner-write/model/use-exhibit-search";
import { getApiErrorMessage } from "@/shared/api/error-message";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { ListSkeleton } from "@/shared/ui/skeleton";

interface ExhibitSearchFieldProps {
    value: number | null;
    onChange: (exhibitId: number) => void;
}

export function ExhibitSearchField({ value, onChange }: ExhibitSearchFieldProps) {
    const t = useTranslations("banner.form");
    const [input, setInput] = useState("");
    const [keyword, setKeyword] = useState("");

    const results = useExhibitSearch(keyword);
    const selected = useSelectedExhibit(value);

    const search = () => setKeyword(input.trim());

    return (
        <div className="flex flex-col gap-2">
            <p className="text-body-02-regular text-text-primary">
                {value === null
                    ? t("exhibitEmpty")
                    : t("exhibitSelected", { title: selected.data?.title ?? `#${value}` })}
            </p>
            <div className="flex gap-2">
                <Input
                    value={input}
                    aria-label={t("exhibit")}
                    placeholder={t("exhibitPlaceholder")}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
                        e.preventDefault();
                        search();
                    }}
                />
                <Button type="button" variant="outline" onClick={search}>
                    {t("exhibitSearch")}
                </Button>
            </div>
            {keyword !== "" && (
                <div className="max-h-40 overflow-y-auto rounded-md border border-gray-100">
                    {results.isFetching ? (
                        <ListSkeleton rows={3} className="p-2" />
                    ) : results.error ? (
                        <p role="alert" className="p-3 text-body-02-regular text-red-500">
                            {getApiErrorMessage(results.error) ?? t("exhibitLoadFailed")}
                        </p>
                    ) : results.data?.items.length ? (
                        results.data.items.map((item) => (
                            <button
                                key={item.exhibitId}
                                type="button"
                                aria-pressed={item.exhibitId === value}
                                onClick={() => onChange(item.exhibitId)}
                                className="block w-full truncate px-3 py-2 text-left text-body-02-regular hover:bg-gray-50 aria-pressed:bg-gray-100"
                            >
                                {item.title}
                            </button>
                        ))
                    ) : (
                        <p className="p-3 text-body-02-regular text-text-secondary">{t("exhibitNoResult")}</p>
                    )}
                </div>
            )}
        </div>
    );
}