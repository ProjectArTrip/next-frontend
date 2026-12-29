
"use client";

import { isFormValid } from "@/entities/exhibit/model/exhibit-form";
import { EXHIBIT_STATUSES, type ExhibitDetail } from "@/entities/exhibit/model/types";
import { useTranslations } from "next-intl";
import Image from "next/image";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toUpdatePayload, useExhibitForm } from "@/features/exhibit-edit/model/use-exhibit-form";
import { useUpdateExhibit } from "@/features/exhibit-edit/model/use-update-exhibit";
import { FormField } from "@/shared/ui/form-field";
import { FilterDropdown } from "@/shared/ui/filter-dropdown";
import { ConfirmDialog } from "@/shared/ui/confirm-dialog";
import { MultiSelectChips } from "@/shared/ui/multi-select-chips";
import { keywordsQueryOptions } from "@/entities/keyword/api/keywords-query";
import { domesticRegionsQueryOptions } from "@/entities/exhibit/api/location-query";
import { useQuery } from "@tanstack/react-query";
import { keywordNamesOf } from "@/entities/keyword/model/types";

const INPUT_CLASS = "field-surface px-3 py-2 text-body-02-regular";

interface ExhibitEditFormProps {
    initial: ExhibitDetail;
    returnUrl: Route;
    isDeleting: boolean;
    onDelete: (onSuccess: () => void) => void;
}

export function ExhibitEditForm({ initial, returnUrl, isDeleting, onDelete }: ExhibitEditFormProps) {
    const t = useTranslations("exhibit");
    const tCommon = useTranslations("common");
    const router = useRouter();
    const { form, setField, isDirty } = useExhibitForm(initial);
    const updateMutation = useUpdateExhibit(initial.exhibitId);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [cancelOpen, setCancelOpen] = useState(false);

    const valid = isFormValid(form);
    const isSubmitting = updateMutation.isPending;
    const statusOptions = EXHIBIT_STATUSES.map((value) => ({ value, label: t(`status.${value}`) }));
    const { data: regions = [] } = useQuery(domesticRegionsQueryOptions);
    const regionNames = [...new Set([...regions, initial.region])].filter(Boolean);
    const regionOptions = [
        { value: undefined, label: t("form.regionPlaceholder") },
        ...regionNames.map((name) => ({ value: name, label: name })),
    ];

    const handleDelete = () => {
        onDelete(() => {
            setDeleteOpen(false);
            router.push(returnUrl);
        });
    };

    const handleCancel = () => {
        if (isDirty) {
            setCancelOpen(true);
        } else {
            router.push(returnUrl);
        }
    };

    const handleConfirmCancel = () => {
        setCancelOpen(false);
        router.push(returnUrl);
    };

    const { data: genreNames = [] } = useQuery({
        ...keywordsQueryOptions,
        select: (keywords) => keywordNamesOf(keywords, "GENRE"),
    });
    const { data: styleNames = [] } = useQuery({
        ...keywordsQueryOptions,
        select: (keywords) => keywordNamesOf(keywords, "STYLE"),
    });

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if (!valid || isSubmitting) return;
        updateMutation.mutate(toUpdatePayload(form), {
            onSuccess: () => router.push(returnUrl),
        });
    };

    return (
        <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">{t("sections.basic")}</h2>
                <FormField label={t("fields.title")} required>
                    <input type="text" value={form.title}
                        onChange={(e) => setField("title", e.target.value)}
                        className={INPUT_CLASS} />
                </FormField>
                <FormField label={t("fields.description")}>
                    <textarea value={form.description}
                        onChange={(e) => setField("description", e.target.value)}
                        rows={4} className={INPUT_CLASS} />
                </FormField>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">{t("sections.scheduleAndStatus")}</h2>
                <div className="grid grid-cols-2 gap-4">
                    <FormField label={t("form.startDate")} required>
                        <input type="date" value={form.startDate}
                            onChange={(e) => setField("startDate", e.target.value)}
                            className={INPUT_CLASS} />
                    </FormField>
                    <FormField label={t("form.endDate")} required>
                        <input type="date" value={form.endDate}
                            onChange={(e) => setField("endDate", e.target.value)}
                            className={INPUT_CLASS} />
                    </FormField>
                </div>
                <FormField label={t("fields.status")} required>
                    <FilterDropdown
                        placeholder={t("form.statusPlaceholder")}
                        options={statusOptions}
                        value={form.status}
                        onChange={(v) => { if (v) setField("status", v); }}
                        className="w-full"
                    />
                </FormField>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">{t("sections.location")}</h2>
                <FormField label={t("fields.hallName")} required>
                    <input type="text" value={form.exhibitHallName}
                        onChange={(e) => setField("exhibitHallName", e.target.value)}
                        className={INPUT_CLASS} />
                </FormField>
                <div className="grid grid-cols-2 gap-4">
                    <FormField label={t("fields.region")}>
                        <FilterDropdown
                            placeholder={t("form.regionPlaceholder")}
                            options={regionOptions}
                            value={form.region || undefined}
                            onChange={(v) => setField("region", v ?? "")}
                            className="w-full"
                        />
                    </FormField>
                    <FormField label={t("fields.city")}>
                        <input type="text" value={form.city}
                            onChange={(e) => setField("city", e.target.value)}
                            className={INPUT_CLASS} />
                    </FormField>
                </div>
                <FormField label={t("fields.address")}>
                    <input type="text" value={form.address}
                        onChange={(e) => setField("address", e.target.value)}
                        className={INPUT_CLASS} />
                </FormField>
                <div className="grid grid-cols-2 gap-4">
                    <FormField label={t("fields.latitude")}>
                        <input type="text" inputMode="decimal" value={form.latitude}
                            onChange={(e) => setField("latitude", e.target.value)}
                            className={INPUT_CLASS} />
                    </FormField>
                    <FormField label={t("fields.longitude")}>
                        <input type="text" inputMode="decimal" value={form.longitude}
                            onChange={(e) => setField("longitude", e.target.value)}
                            className={INPUT_CLASS} />
                    </FormField>
                </div>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">{t("sections.media")}</h2>
                <FormField label={t("fields.posterUrl")} group>
                    <div className="flex gap-3">
                        <input type="url" value={form.posterUrl}
                            aria-label={t("fields.posterUrl")}
                            onChange={(e) => setField("posterUrl", e.target.value)}
                            placeholder="https://..."
                            className={`${INPUT_CLASS} flex-1`} />
                        <PosterPreview url={form.posterUrl} />
                    </div>
                </FormField>
                <FormField label={t("fields.ticketUrl")}>
                    <input type="url" value={form.ticketUrl}
                        onChange={(e) => setField("ticketUrl", e.target.value)}
                        placeholder="https://..."
                        className={INPUT_CLASS} />
                </FormField>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">{t("sections.operation")}</h2>
                <FormField label={t("fields.phone")}>
                    <input type="text" value={form.phone}
                        onChange={(e) => setField("phone", e.target.value)}
                        className={INPUT_CLASS} />
                </FormField>
                <FormField label={t("fields.openingHours")}>
                    <textarea
                        value={form.openingHours}
                        onChange={(e) => setField("openingHours", e.target.value)}
                        rows={3}
                        className={INPUT_CLASS}
                        placeholder={t("form.editOpeningHoursPlaceholder")}
                    />
                </FormField>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">{t("sections.category")}</h2>
                <FormField label={t("fields.genres")} group>
                    <MultiSelectChips
                        options={genreNames}
                        value={form.genres}
                        onChange={(next) => setField("genres", next)}
                        placeholder={t("form.genresPlaceholder")}
                    />
                </FormField>
                <FormField label={t("fields.styles")} group>
                    <MultiSelectChips
                        options={styleNames}
                        value={form.styles}
                        onChange={(next) => setField("styles", next)}
                        placeholder={t("form.stylesPlaceholder")}
                    />
                </FormField>
            </section>

            {updateMutation.isError && (
                <p className="text-body-02-regular text-red-500">
                    {t("form.submitFailed")}
                </p>
            )}

            <div className="flex justify-end gap-2">
                <button
                    type="button"
                    onClick={() => setDeleteOpen(true)}
                    disabled={isSubmitting || isDeleting}
                    className="rounded-md border border-gray-200 px-5 py-2 text-body-02-regular text-text-primary hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    {tCommon("delete")}
                </button>
                <button
                    type="submit"
                    disabled={!valid || isSubmitting || isDeleting}
                    className="rounded-md bg-primary-300 px-5 py-2 text-body-02-regular text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    {isSubmitting ? tCommon("registering") : tCommon("register")}
                </button>
                <button
                    type="button"
                    onClick={handleCancel}
                    disabled={isSubmitting || isDeleting}
                    className="rounded-md border border-gray-200 px-5 py-2 text-body-02-regular text-text-primary hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    {tCommon("cancel")}
                </button>
            </div>

            <ConfirmDialog
                open={deleteOpen}
                title={t("delete.title")}
                description={t("delete.editDescription", { title: initial.title })}
                confirmLabel={isDeleting ? tCommon("deleting") : tCommon("delete")}
                confirmVariant="danger"
                onConfirm={handleDelete}
                onCancel={() => setDeleteOpen(false)}
            />

            <ConfirmDialog
                open={cancelOpen}
                title={t("form.leaveTitle")}
                description={t("form.leaveDescription")}
                confirmLabel={t("form.leaveConfirm")}
                onConfirm={handleConfirmCancel}
                onCancel={() => setCancelOpen(false)}
            />
        </form>
    );
}

function PosterPreview({ url }: { url: string }) {
    const t = useTranslations("exhibit.form");
    const [failedUrl, setFailedUrl] = useState<string | null>(null);
    const errored = failedUrl === url;

    if (!url || errored) {
        return (
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md border border-gray-100 bg-gray-50 text-body-03-regular text-text-secondary">
                -
            </div>
        );
    }

    return (
        <Image
            src={url}
            alt={t("posterPreview")}
            width={64}
            height={64}
            unoptimized
            onError={() => setFailedUrl(url)}
            className="h-16 w-16 shrink-0 rounded-md border border-gray-100 object-cover"
        />
    );
}