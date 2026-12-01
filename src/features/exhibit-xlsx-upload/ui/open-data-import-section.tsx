"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import { getApiErrorMessage } from "@/shared/api/error-message";
import { Button } from "@/shared/ui/button";
import { exhibitDraftSchema } from "@/entities/exhibit/model/types";
import { toRejectedRows } from "@/features/exhibit-xlsx-upload/lib/to-rejected-rows";
import type { ImportDraftForm } from "@/features/exhibit-xlsx-upload/model/import-draft-form";
import { useImportExhibits } from "@/features/exhibit-xlsx-upload/model/use-import-exhibits";
import { useOpenDataPreview } from "@/features/exhibit-xlsx-upload/model/use-open-data-preview";
import { CsvPreviewTable } from "@/features/exhibit-xlsx-upload/ui/xlsx-preview-table";
import { ImportErrorList } from "@/features/exhibit-xlsx-upload/ui/xlsx-upload-section";

export function OpenDataImportSection() {
    const t = useTranslations("exhibitImport");
    const [page, setPage] = useState(0);
    const preview = useOpenDataPreview(page);
    const submit = useImportExhibits();

    const rows = preview.data?.rows ?? [];
    const sourceTotalCount = preview.data?.sourceTotalCount ?? 0;
    const firstRowNumber = rows[0]?.rowNumber ?? 0;
    const lastRowNumber = rows[rows.length - 1]?.rowNumber ?? 0;
    const hasNext = lastRowNumber < sourceTotalCount;

    const { register, setValue, handleSubmit: submitForm } = useForm<ImportDraftForm>({
        values: preview.data ? { rows: preview.data.rows } : undefined,
    });

    const submitErrors = toRejectedRows(submit.error);
    const tableErrors = submit.isError ? submitErrors : (preview.data?.errors ?? []);
    const canSubmit = rows.length > 0 && !submit.isPending && !preview.isFetching;

    const previewFailure = preview.isError ? (getApiErrorMessage(preview.error) ?? t("previewFailed")) : null;
    const submitFailure =
        submit.isError && submitErrors.length === 0 ? (getApiErrorMessage(submit.error) ?? t("submitFailed")) : null;

    const movePage = (next: number) => {
        setPage(next);
        submit.reset();
    };

    const handleSubmit = submitForm(({ rows: formRows }) => {
        if (!canSubmit) return;
        const drafts = formRows.map((row) => exhibitDraftSchema.parse(row));
        submit.mutate(drafts, { onSuccess: () => preview.refetch() });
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
                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        disabled={page === 0 || preview.isFetching}
                        onClick={() => movePage(page - 1)}
                    >
                        {t("openData.prev")}
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        disabled={!hasNext || preview.isFetching}
                        onClick={() => movePage(page + 1)}
                    >
                        {t("openData.next")}
                    </Button>
                    <Button size="sm" disabled={!canSubmit} onClick={handleSubmit}>
                        {submit.isPending ? t("submitting") : t("openData.submit")}
                    </Button>
                </div>
            </div>

            {preview.isPending && <p className="text-body-02-regular text-text-secondary">{t("openData.loading")}</p>}
            {previewFailure && <p role="alert" className="text-body-02-regular text-sub-red">{previewFailure}</p>}
            {submitFailure && <p role="alert" className="text-body-02-regular text-sub-red">{submitFailure}</p>}
            {submit.isSuccess && (
                <p className="text-body-02-regular text-text-primary">
                    {t("openData.imported", {
                        created: submit.data.createdCount,
                        skipped: submit.data.skippedCount,
                    })}
                </p>
            )}

            <ImportErrorList errors={tableErrors} />

            {preview.data && (
                <div className="flex flex-col gap-3">
                    <p className="text-body-02-regular text-text-primary">
                        {rows.length > 0
                            ? t("openData.range", { total: sourceTotalCount, from: firstRowNumber, to: lastRowNumber })
                            : t("openData.empty")}
                    </p>
                    {preview.data.duplicateRows.length > 0 && (
                        <p className="text-body-02-regular text-text-secondary">
                            {t("duplicateNotice", { count: preview.data.duplicateRows.length })}
                        </p>
                    )}
                    <CsvPreviewTable key={preview.dataUpdatedAt} rows={rows} errors={tableErrors} register={register} setValue={setValue} />
                </div>
            )}
        </div>
    );
}