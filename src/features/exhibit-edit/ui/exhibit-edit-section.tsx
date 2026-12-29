"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { exhibitDetailQueryOptions } from "@/entities/exhibit/api/exhibit-detail-query";
import { ExhibitEditForm } from "@/features/exhibit-edit/ui/exhibit-edit-form";
import { DetailSkeleton } from "@/shared/ui/skeleton";
import type { Route } from "next";

interface ExhibitEditSectionProps {
    exhibitId: number;
    returnUrl: Route;
    isDeleting: boolean;
    onDelete: (onSuccess: () => void) => void;
}

export function ExhibitEditSection({ exhibitId, returnUrl, isDeleting, onDelete }: ExhibitEditSectionProps) {
    const t = useTranslations("exhibit.form");
    const tCommon = useTranslations("common");
    const { data, isLoading, isError, error } = useQuery(exhibitDetailQueryOptions(exhibitId));

    return (
        <div className="flex flex-col gap-6">
            <Link
                href={returnUrl}
                className="flex w-fit items-center gap-2 text-headline font-bold text-text-primary hover:opacity-80"
            >
                <ChevronLeft className="h-6 w-6" />
                {t("editTitle")}
            </Link>

            <section className="flex flex-col gap-6 rounded-2xl border border-gray-50 bg-gray-0 p-8">
                {isLoading && !data && <DetailSkeleton />}

                {isError && !data && (
                    <p className="text-body-01-regular text-red-500">
                        {tCommon("errorMessage", {
                            message: error instanceof Error ? error.message : tCommon("unknownError"),
                        })}
                    </p>
                )}

                {data && (
                    <ExhibitEditForm
                        key={data.exhibitId}
                        initial={data}
                        returnUrl={returnUrl}
                        isDeleting={isDeleting}
                        onDelete={onDelete}
                    />
                )}
            </section>
        </div>
    );
}