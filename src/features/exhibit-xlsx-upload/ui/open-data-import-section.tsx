"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import { getApiErrorMessage } from "@/shared/api/error-message";
import { Button } from "@/shared/ui/button";
import { ListSkeleton } from "@/shared/ui/skeleton";
import { exhibitDraftSchema } from "@/entities/exhibit/model/types";
import { keywordsQueryOptions } from "@/entities/keyword/api/keywords-query";
import {
    separateUnknownKeywords,
    type ExcludedKeyword,
} from "@/features/exhibit-xlsx-upload/lib/separate-unknown-keywords";
import { toRejectedRows } from "@/features/exhibit-xlsx-upload/lib/to-rejected-rows";
import type { ImportDraftForm } from "@/features/exhibit-xlsx-upload/model/import-draft-form";
import { useImportExhibits } from "@/features/exhibit-xlsx-upload/model/use-import-exhibits";
import {
    keepFailedRows,
    OPEN_DATA_PREVIEW_QUERY_KEY,
    useOpenDataPreview,
} from "@/features/exhibit-xlsx-upload/model/use-open-data-preview";
import { CsvPreviewTable } from "@/features/exhibit-xlsx-upload/ui/xlsx-preview-table";
import { EmptyColumnChips } from "@/features/exhibit-xlsx-upload/ui/empty-column-chips";
import { ExcludedKeywordList } from "@/features/exhibit-xlsx-upload/ui/excluded-keyword-list";
import { ImportErrorList } from "@/features/exhibit-xlsx-upload/ui/import-error-list";
import { ImportResultDialog } from "@/features/exhibit-xlsx-upload/ui/import-result-dialog";
import { OpenDataProgress } from "@/features/exhibit-xlsx-upload/ui/open-data-progress";

export function OpenDataImportSection() {
    const t = useTranslations("exhibitImport");
    const queryClient = useQueryClient();
    const [started, setStarted] = useState(false);
    const preview = useOpenDataPreview(started);
    const submit = useImportExhibits({ skipInvalid: true });
    const keywords = useQuery(keywordsQueryOptions);
    const [resultOpen, setResultOpen] = useState(false);
    const [submittedExcluded, setSubmittedExcluded] = useState<ExcludedKeyword[]>([]);

    const loaded = preview.hasNextPage ? undefined : preview.data;
    const keywordList = keywords.data;
    const separated = useMemo(
        () => (loaded && keywordList ? separateUnknownKeywords(loaded, keywordList) : undefined),
        [loaded, keywordList],
    );
    const isLoading = started && ((!loaded && (preview.isFetching || !preview.isError)) || keywords.isPending);
    const rows = separated?.rows ?? [];
    const currentExcluded = separated?.excluded ?? [];
    const excluded = currentExcluded.length > 0 ? currentExcluded : submittedExcluded;

    const { control, register, setValue, handleSubmit: submitForm } = useForm<ImportDraftForm>({
        values: separated ? { rows: separated.rows } : undefined,
    });

    const submitErrors = toRejectedRows(submit.error);
    const tableErrors = submit.isError ? submitErrors : (separated?.errors ?? []);
    const keywordFailure = keywords.isError ? (getApiErrorMessage(keywords.error) ?? t("previewFailed")) : null;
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
        setSubmittedExcluded(excluded);
        submit.mutate(drafts, {
            onSuccess: (result) => {
                setResultOpen(true);
                if (result.errors.length > 0) {
                    keepFailedRows(queryClient, formRows, result.errors);
                    return;
                }
                setStarted(false);
                queryClient.removeQueries({ queryKey: OPEN_DATA_PREVIEW_QUERY_KEY });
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

            <section className="flex flex-col gap-6 rounded-2xl border border-gray-50 bg-gray-0 p-8">
                {!started && (
                    <div className="flex flex-col items-start gap-3">
                        <p className="text-body-02-regular text-text-secondary">{t("openData.startHint")}</p>
                        <Button onClick={() => setStarted(true)}>{t("openData.start")}</Button>
                    </div>
                )}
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
                {keywordFailure && <p role="alert" className="text-body-02-regular text-sub-red">{keywordFailure}</p>}

                <ImportErrorList errors={tableErrors} />
                <ExcludedKeywordList excluded={excluded} />

                {loaded && separated && keywordList && (
                    <div className="flex flex-col gap-3">
                        <p className="text-body-02-regular text-text-primary">
                            {rows.length > 0 ? t("openData.loaded", { count: rows.length }) : t("openData.empty")}
                        </p>
                        {loaded.duplicateCount > 0 && (
                            <p className="text-body-02-regular text-text-secondary">
                                {t("openData.duplicatesExcluded", { count: loaded.duplicateCount })}
                            </p>
                        )}
                        <EmptyColumnChips control={control} />
                        <CsvPreviewTable
                            key={preview.dataUpdatedAt}
                            rows={rows}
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
                    onOpenChange={setResultOpen}
                />
            )}
        </div>
    );
}
