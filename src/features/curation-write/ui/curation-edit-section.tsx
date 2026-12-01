"use client";

import { useCurationDetail } from "@/features/curation-write/model/use-curation-detail";
import { CurationForm } from "@/features/curation-write/ui/curation-form";

export function CurationEditSection({ curationId }: { curationId: number }) {
    const { data, isLoading, isError } = useCurationDetail(curationId);

    if (isLoading) return <p className="py-8 text-center text-body-02-regular text-text-secondary">불러오는 중...</p>;
    if (isError || !data) return <p className="py-8 text-center text-body-02-regular text-red-500">불러오기 실패</p>;

    return <CurationForm initial={data} />;
}