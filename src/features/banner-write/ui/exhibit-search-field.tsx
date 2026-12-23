"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useQuery } from "@tanstack/react-query";
import { exhibitDetailQueryOptions } from "@/entities/exhibit/api/exhibit-detail-query";
import { getExhibits } from "@/entities/exhibit/api/get-exhibits";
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

    const results = useQuery({
        queryKey: ["exhibit-picker", { keyword }],
        queryFn: ({ signal }) => getExhibits({ keyword }, signal),
        enabled: keyword !== "",
    });

    // 배너 목록은 전시 번호만 주므로 제목은 전시 상세에서 읽는다
    const selected = useQuery({
        ...exhibitDetailQueryOptions(value ?? 0),
        enabled: value !== null,
    });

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