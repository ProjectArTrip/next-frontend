"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import { getApiErrorMessage } from "@/shared/api/error-message";
import { Button } from "@/shared/ui/button";
import { ListSkeleton } from "@/shared/ui/skeleton";
import { exhibitDraftSchema } from "@/entities/exhibit/model/types";
import { toRejectedRows } from "@/features/exhibit-xlsx-upload/lib/to-rejected-rows";
import type { ImportDraftForm } from "@/features/exhibit-xlsx-upload/model/import-draft-form";
import { useImportExhibits } from "@/features/exhibit-xlsx-upload/model/use-import-exhibits";
import { OPEN_DATA_PREVIEW_QUERY_KEY, useOpenDataPreview } from "@/features/exhibit-xlsx-upload/model/use-open-data-preview";
import { CsvPreviewTable } from "@/features/exhibit-xlsx-upload/ui/xlsx-preview-table";
import { ImportErrorList } from "@/features/exhibit-xlsx-upload/ui/xlsx-upload-section";
import { ImportResultDialog } from "@/features/exhibit-xlsx-upload/ui/import-result-dialog";
import { OpenDataProgress } from "@/features/exhibit-xlsx-upload/ui/open-data-progress";

export function OpenDataImportSection() {
    const t = useTranslations("exhibitImport");
    const queryClient = useQueryClient();
    const preview = useOpenDataPreview();
    const submit = useImportExhibits({ skipInvalid: true });
    const [resultOpen, setResultOpen] = useState(false);

    // 불러오는 도중에 표를 띄우면 다음 묶음이 올 때 고친 값이 사라지므로 다 받은 뒤에 보여 준다
    const loaded = preview.hasNextPage ? undefined : preview.data;
    const isLoading = !loaded && (preview.isFetching || !preview.isError);
    const rows = loaded?.rows ?? [];

    const { register, setValue, handleSubmit: submitForm } = useForm<ImportDraftForm>({
        values: loaded ? { rows: loaded.rows } : undefined,
    });

    const submitErrors = toRejectedRows(submit.error);
    const tableErrors = submit.isError ? submitErrors : (loaded?.errors ?? []);
    const canSubmit = rows.length > 0 && !submit.isPending && !preview.isFetching;

    const previewFailure =
        preview.isError && !preview.isFetching ? (getApiErrorMessage(preview.error) ?? t("previewFailed")) : null;
    const submitFailure =
        submit.isError && submitErrors.length === 0 ? (getApiErrorMessage(submit.error) ?? t("submitFailed")) : null;

    const handleRetry = () => {
        if (preview.hasNextPage) preview.fetchNextPage();
        else preview.refetch();
    };

    const handleSubmit = submitForm(({ rows: formRows }) => {
        if (!canSubmit) return;
        const drafts = formRows.map((row) => exhibitDraftSchema.parse(row));
        submit.mutate(drafts, {
            onSuccess: () => {
                setResultOpen(true);
                // refetch 는 다시 받는 동안 등록 전 표를 그대로 두므로, 비우고 처음부터 불러온다
                queryClient.resetQueries({ queryKey: OPEN_DATA_PREVIEW_QUERY_KEY });
            },
        });
    });

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <Link
                    href="/admin/exhibits"
                    className="flex items-center gap-2 text-headline font-bold text-text-primary hover:opacity-80"
                >
                    <ChevronLeft className="h-6 w-6" />
                    {t("openData.title")}
                </Link>
                <Button size="sm" disabled={!canSubmit} onClick={handleSubmit}>
                    {submit.isPending ? t("submitting") : t("openData.submit")}
                </Button>
            </div>

            {isLoading && (
                <div className="relative">
                    <ListSkeleton />
                    <OpenDataProgress
                        checked={preview.data?.checkedCount ?? 0}
                        total={preview.data?.sourceTotalCount ?? 0}
                    />
                </div>
            )}
            {previewFailure && (
                <div className="flex items-center gap-3">
                    <p role="alert" className="text-body-02-regular text-sub-red">{previewFailure}</p>
                    <Button variant="outline" size="sm" onClick={handleRetry}>
                        {t("openData.retry")}
                    </Button>
                </div>
            )}
            {submitFailure && <p role="alert" className="text-body-02-regular text-sub-red">{submitFailure}</p>}
            {submit.isSuccess && <ImportResultDialog result={submit.data} open={resultOpen} onOpenChange={setResultOpen} />}

            <ImportErrorList errors={tableErrors} />

            {loaded && (
                <div className="flex flex-col gap-3">
                    <p className="text-body-02-regular text-text-primary">
                        {rows.length > 0 ? t("openData.loaded", { count: rows.length }) : t("openData.empty")}
                    </p>
                    {loaded.duplicateCount > 0 && (
                        <p className="text-body-02-regular text-text-secondary">
                            {t("openData.duplicatesExcluded", { count: loaded.duplicateCount })}
                        </p>
                    )}
                    <CsvPreviewTable key={preview.dataUpdatedAt} rows={rows} errors={tableErrors} register={register} setValue={setValue} />
                </div>
            )}
        </div>
    );
}
