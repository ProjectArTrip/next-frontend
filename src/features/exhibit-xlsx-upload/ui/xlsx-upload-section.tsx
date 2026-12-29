"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { ConfirmDialog } from "@/shared/ui/confirm-dialog";
import { ListSkeleton } from "@/shared/ui/skeleton";
import { getApiErrorMessage } from "@/shared/api/error-message";
import { saveBlob } from "@/shared/lib/save-blob";
import { exhibitDraftSchema } from "@/entities/exhibit/model/types";
import { keywordsQueryOptions } from "@/entities/keyword/api/keywords-query";
import {
    keepFailedImportRows,
    useExhibitImportPreview,
} from "@/features/exhibit-xlsx-upload/model/use-exhibit-import-preview";
import { useImportExhibits } from "@/features/exhibit-xlsx-upload/model/use-import-exhibits";
import { useDownloadImportTemplate } from "@/features/exhibit-xlsx-upload/model/use-download-import-template";
import { CsvDropZone } from "@/features/exhibit-xlsx-upload/ui/xlsx-drop-zone";
import { CsvPreviewTable } from "@/features/exhibit-xlsx-upload/ui/xlsx-preview-table";
import { EmptyColumnChips } from "@/features/exhibit-xlsx-upload/ui/empty-column-chips";
import { ExcludedKeywordList } from "@/features/exhibit-xlsx-upload/ui/excluded-keyword-list";
import { ImportErrorList } from "@/features/exhibit-xlsx-upload/ui/import-error-list";
import { ImportResultDialog } from "@/features/exhibit-xlsx-upload/ui/import-result-dialog";
import { useForm } from "react-hook-form";
import type { ImportDraftForm } from "@/features/exhibit-xlsx-upload/model/import-draft-form";
import { toRejectedRows } from "@/features/exhibit-xlsx-upload/lib/to-rejected-rows";
import {
    separateUnknownKeywords,
    type ExcludedKeyword,
} from "@/features/exhibit-xlsx-upload/lib/separate-unknown-keywords";

export function CsvUploadSection() {
    const t = useTranslations("exhibitImport");
    const router = useRouter();
    const queryClient = useQueryClient();
    const [file, setFile] = useState<File | null>(null);
    const [clearOpen, setClearOpen] = useState(false);
    const [resultOpen, setResultOpen] = useState(false);
    const [submittedExcluded, setSubmittedExcluded] = useState<ExcludedKeyword[]>([]);
    const preview = useExhibitImportPreview(file);
    const keywords = useQuery(keywordsQueryOptions);
    const submit = useImportExhibits({ skipInvalid: true });
    const templateDownload = useDownloadImportTemplate();

    const previewData = preview.data;
    const keywordList = keywords.data;
    const separated = useMemo(
        () => (previewData && keywordList ? separateUnknownKeywords(previewData, keywordList) : undefined),
        [previewData, keywordList],
    );
    const currentExcluded = separated?.excluded ?? [];
    const excluded = currentExcluded.length > 0 ? currentExcluded : submittedExcluded;
    const submitErrors = toRejectedRows(submit.error);
    const { control, register, setValue, handleSubmit: submitForm } = useForm<ImportDraftForm>({
        values: separated ? { rows: separated.rows } : undefined,
    });
    const tableErrors = submit.isError ? submitErrors : (separated?.errors ?? []);
    const canSubmit = (separated?.rows.length ?? 0) > 0 && !submit.isPending;
    const isPreviewLoading = preview.isLoading || (Boolean(previewData) && keywords.isPending);

    const previewError = preview.error ?? (previewData ? keywords.error : null);
    const previewFailure = previewError ? (getApiErrorMessage(previewError) ?? t("previewFailed")) : null;
    const submitFailure =
        submit.isError && submitErrors.length === 0 ? (getApiErrorMessage(submit.error) ?? t("submitFailed")) : null;
    const templateFailure = templateDownload.isError ? t("templateFailed") : null;

    const handleFileSelect = (next: File | null) => {
        setFile(next);
        setSubmittedExcluded([]);
        submit.reset();
    };

    const handleClearAll = () => {
        handleFileSelect(null);
        setClearOpen(false);
    };

    const handleSubmit = submitForm(({ rows }) => {
        if (!canSubmit || !file) return;
        const drafts = rows.map((row) => exhibitDraftSchema.parse(row));
        setSubmittedExcluded(excluded);
        submit.mutate(drafts, {
            onSuccess: (result) => {
                setResultOpen(true);
                if (result.errors.length > 0) keepFailedImportRows(queryClient, file, rows, result.errors);
            },
        });
    });

    const handleResultOpenChange = (open: boolean) => {
        setResultOpen(open);
        if (!open && submit.data?.errors.length === 0) router.push("/admin/exhibits");
    };

    const handleTemplateDownload = () => {
        templateDownload.mutate(undefined, { onSuccess: (blob) => saveBlob(blob, t("templateFileName")) });
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <Link
                    href="/admin/exhibits"
                    className="flex items-center gap-2 text-headline font-bold text-text-primary hover:opacity-80"
                >
                    <ChevronLeft className="h-6 w-6" />
                    {t("title")}
                </Link>
                <div className="flex items-center justify-end gap-2">
                    <button
                        type="button"
                        onClick={handleTemplateDownload}
                        disabled={templateDownload.isPending}
                        className="rounded-md border border-gray-200 px-4 py-2 text-body-02-regular text-text-primary hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        {t("templateDownload")}
                    </button>
                    {file && (
                        <button
                            type="button"
                            onClick={() => setClearOpen(true)}
                            className="rounded-md border border-gray-200 px-4 py-2 text-body-02-regular text-text-primary hover:bg-gray-50"
                        >
                            {t("clearAll")}
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={!canSubmit}
                        className="rounded-md bg-text-primary px-4 py-2 text-body-02-regular text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        {submit.isPending ? t("submitting") : t("submit")}
                    </button>
                </div>
            </div>

            <section className="flex flex-col gap-6 rounded-2xl border border-gray-50 bg-gray-0 p-8">
                <CsvDropZone file={file} onFileSelect={handleFileSelect} />

                {templateFailure && <p className="text-body-02-regular text-red-500">{templateFailure}</p>}
                {isPreviewLoading && <ListSkeleton />}
                {previewFailure && <p className="text-body-02-regular text-red-500">{previewFailure}</p>}
                {submitFailure && <p className="text-body-02-regular text-red-500">{submitFailure}</p>}

                <ImportErrorList errors={tableErrors} />
                <ExcludedKeywordList excluded={excluded} />

                {previewData && separated && keywordList && (
                    <div className="flex flex-col gap-3">
                        <p className="text-body-02-regular text-text-primary">
                            {t("parsedCount", { count: previewData.totalCount })}
                        </p>
                        {previewData.duplicateRows.length > 0 && (
                            <p className="text-body-02-regular text-text-secondary">
                                {t("duplicateNotice", { count: previewData.duplicateRows.length })}
                            </p>
                        )}
                        <EmptyColumnChips control={control} />
                        <CsvPreviewTable
                            key={preview.dataUpdatedAt}
                            rows={separated.rows}
                            errors={tableErrors}
                            keywords={keywordList}
                            control={control}
                            register={register}
                            setValue={setValue}
                        />
                    </div>
                )}
            </section>

            {submit.isSuccess && (
                <ImportResultDialog
                    result={submit.data}
                    excluded={excluded}
                    open={resultOpen}
                    onOpenChange={handleResultOpenChange}
                />
            )}

            <ConfirmDialog
                open={clearOpen}
                title={t("clearConfirm.title")}
                description={t("clearConfirm.description")}
                confirmLabel={t("clearConfirm.confirm")}
                cancelLabel={t("clearConfirm.cancel")}
                confirmVariant="danger"
                onConfirm={handleClearAll}
                onCancel={() => setClearOpen(false)}
            />
        </div>
    );
}