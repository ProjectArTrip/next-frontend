"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { ConfirmDialog } from "@/shared/ui/confirm-dialog";
import { getApiErrorMessage } from "@/shared/api/error-message";
import { saveBlob } from "@/shared/lib/save-blob";
import { exhibitDraftSchema, type ExhibitImportError } from "@/entities/exhibit/model/types";
import { useExhibitImportPreview } from "@/features/exhibit-xlsx-upload/model/use-exhibit-import-preview";
import { useImportExhibits } from "@/features/exhibit-xlsx-upload/model/use-import-exhibits";
import { useDownloadImportTemplate } from "@/features/exhibit-xlsx-upload/model/use-download-import-template";
import { CsvDropZone } from "@/features/exhibit-xlsx-upload/ui/xlsx-drop-zone";
import { CsvPreviewTable } from "@/features/exhibit-xlsx-upload/ui/xlsx-preview-table";
import { useForm } from "react-hook-form";
import type { ImportDraftForm } from "@/features/exhibit-xlsx-upload/model/import-draft-form";
import { toRejectedRows } from "@/features/exhibit-xlsx-upload/lib/to-rejected-rows";

export function CsvUploadSection() {
    const t = useTranslations("exhibitImport");
    const router = useRouter();
    const [file, setFile] = useState<File | null>(null);
    const [clearOpen, setClearOpen] = useState(false);
    const preview = useExhibitImportPreview(file);
    const submit = useImportExhibits();
    const templateDownload = useDownloadImportTemplate();

    const previewData = preview.data;
    const previewErrors = previewData?.errors ?? [];
    const submitErrors = toRejectedRows(submit.error);
    const { register, setValue, handleSubmit: submitForm } = useForm<ImportDraftForm>({
        values: previewData ? { rows: previewData.rows } : undefined,
    });
    const tableErrors = submit.isError ? submitErrors : previewErrors;
    const canSubmit = (previewData?.rows.length ?? 0) > 0 && !submit.isPending;

    const previewFailure = preview.isError ? (getApiErrorMessage(preview.error) ?? t("previewFailed")) : null;
    const submitFailure =
        submit.isError && submitErrors.length === 0 ? (getApiErrorMessage(submit.error) ?? t("submitFailed")) : null;
    const templateFailure = templateDownload.isError ? t("templateFailed") : null;

    const handleFileSelect = (next: File | null) => {
        setFile(next);
        submit.reset();
    };

    const handleClearAll = () => {
        handleFileSelect(null);
        setClearOpen(false);
    };

    const handleSubmit = submitForm(({ rows }) => {
        if (!canSubmit) return;
        const drafts = rows.map((row) => exhibitDraftSchema.parse(row));
        submit.mutate(drafts, { onSuccess: () => router.push("/admin/exhibits") });
    });

    const handleTemplateDownload = () => {
        templateDownload.mutate(undefined, { onSuccess: (blob) => saveBlob(blob, t("templateFileName")) });
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <Link
                    href="/admin/exhibits"
                    className="flex items-center gap-2 text-headline-04 font-bold text-text-primary hover:opacity-80"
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

            <CsvDropZone file={file} onFileSelect={handleFileSelect} />

            {templateFailure && <p className="text-body-02-regular text-red-500">{templateFailure}</p>}
            {preview.isLoading && <p className="text-body-02-regular text-text-secondary">{t("analyzing")}</p>}
            {previewFailure && <p className="text-body-02-regular text-red-500">{previewFailure}</p>}
            {submitFailure && <p className="text-body-02-regular text-red-500">{submitFailure}</p>}

            <ImportErrorList errors={tableErrors} />

            {previewData && (
                <div className="flex flex-col gap-3">
                    <p className="text-body-02-regular text-text-primary">
                        {t("parsedCount", { count: previewData.totalCount })}
                    </p>
                    {previewData.duplicateRows.length > 0 && (
                        <p className="text-body-02-regular text-text-secondary">
                            {t("duplicateNotice", { count: previewData.duplicateRows.length })}
                        </p>
                    )}
                    <CsvPreviewTable rows={previewData.rows} errors={tableErrors} register={register} setValue={setValue} />
                </div>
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

export function ImportErrorList({ errors }: { errors: ExhibitImportError[] }) {
    const t = useTranslations("exhibitImport");
    if (errors.length === 0) return null;

    return (
        <div className="flex flex-col gap-1 rounded-md border border-red-200 bg-red-50 px-4 py-3">
            <p className="text-body-02-regular font-bold text-red-500">{t("errorTitle", { count: errors.length })}</p>
            <ul className="flex flex-col gap-1 text-body-03-regular text-red-500">
                {errors.map((error, index) => (
                    <li key={`${error.row}-${error.field ?? ""}-${index}`}>
                        {t("errorRow", { row: error.row })} {error.field ? `[${error.field}] ` : ""}
                        {error.message}
                    </li>
                ))}
            </ul>
        </div>
    );
}