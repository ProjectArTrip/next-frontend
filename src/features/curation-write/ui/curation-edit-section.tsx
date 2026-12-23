"use client";

import { useTranslations } from "next-intl";
import { useCurationDetail } from "@/features/curation-write/model/use-curation-detail";
import { CurationForm } from "@/features/curation-write/ui/curation-form";
import { DetailSkeleton } from "@/shared/ui/skeleton";

export function CurationEditSection({ curationId }: { curationId: number }) {
    const t = useTranslations("common");
    const { data, isLoading, isError } = useCurationDetail(curationId);

    if (isLoading) return <DetailSkeleton />;
    if (isError || !data) return <p className="py-8 text-center text-body-02-regular text-red-500">{t("loadFailed")}</p>;

    return <CurationForm initial={data} />;
}