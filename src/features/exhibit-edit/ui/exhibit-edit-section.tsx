"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useExhibitDetail } from "@/features/exhibit-edit/model/use-exhibit-detail";
import { ExhibitEditForm } from "@/features/exhibit-edit/ui/exhibit-edit-form";
import type { Route } from "next";

interface ExhibitEditSectionProps {
    exhibitId: number;
    returnUrl: Route;
}

export function ExhibitEditSection({ exhibitId, returnUrl }: ExhibitEditSectionProps) {
    const { data, isLoading, isError, error } = useExhibitDetail(exhibitId);

    return (
        <div className="flex flex-col gap-6">
            <Link
                href={returnUrl}
                className="flex w-fit items-center gap-2 text-headline-04 font-bold text-text-primary hover:opacity-80"
            >
                <ChevronLeft className="h-6 w-6" />
                전시 수정
            </Link>

            {isLoading && !data && (
                <p className="text-body-01-regular text-text-secondary">불러오는 중...</p>
            )}

            {isError && !data && (
                <p className="text-body-01-regular text-red-500">
                    에러: {error instanceof Error ? error.message : "알 수 없는 오류"}
                </p>
            )}

            {data && <ExhibitEditForm key={data.exhibitId} initial={data} returnUrl={returnUrl} />}
        </div>
    );
}