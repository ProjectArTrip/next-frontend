"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { keywordsQueryOptions } from "@/entities/keyword/api/keywords-query";
import { keywordNamesOf } from "@/entities/keyword/model/types";
import { isFormValid, type ExhibitFormState } from "@/entities/exhibit/model/exhibit-form";
import { EXHIBIT_STATUSES } from "@/entities/exhibit/model/types";
import type { CreateExhibitPayload } from "@/entities/exhibit/api/create-exhibit";
import { useCreateExhibit } from "@/features/exhibit-create/model/use-create-exhibit";
import { domesticRegionsQueryOptions, overseasCountriesQueryOptions } from "@/entities/exhibit/api/location-query";
import { FormField } from "@/shared/ui/form-field";
import { FilterDropdown } from "@/shared/ui/filter-dropdown";
import { MultiSelectChips } from "@/shared/ui/multi-select-chips";
import { ConfirmDialog } from "@/shared/ui/confirm-dialog";
import { getApiErrorMessage } from "@/shared/api/error-message";

const DEFAULT_URL = "https://...xn--2o2b/";

// 화면 문구가 아니라 서버에 저장되는 국가 이름이라 번역하지 않는다
const DOMESTIC_COUNTRY = "한국";

const INPUT_CLASS =
    "rounded-md border border-gray-200 px-3 py-2 text-body-02-regular outline-none focus:border-primary-300";

const INITIAL_FORM: ExhibitFormState = {
    title: "",
    description: "",
    posterUrl: "",
    ticketUrl: "",
    startDate: "",
    endDate: "",
    status: "UPCOMING",
    exhibitHallName: "",
    country: "",
    region: "",
    address: "",
    openingHours: "",
    phone: "",
    latitude: "",
    longitude: "",
    isDomestic: false,
    genres: [],
    styles: [],
};

const DRAFT_KEY = "exhibit-create-draft";

function toCreatePayload(form: ExhibitFormState): CreateExhibitPayload {
    const rawStart = parseToIsoDate(form.startDate);
    const rawEnd = parseToIsoDate(form.endDate);

    return {
        title: form.title.trim(),
        description: form.description,
        posterUrl: form.posterUrl || DEFAULT_URL,
        ticketUrl: form.ticketUrl || DEFAULT_URL,
        startDate: isValidIsoDate(form.startDate) ? rawStart : null,
        endDate: isValidIsoDate(form.endDate) ? rawEnd : null,
        status: form.status,
        exhibitHallName: form.exhibitHallName.trim(),
        country: form.country.trim(),
        region: form.region,
        address: form.address,
        openingHours: form.openingHours,
        phone: form.phone,
        latitude: Number(form.latitude.trim()),
        longitude: Number(form.longitude.trim()),
        isDomestic: form.isDomestic,
        genres: form.genres,
        styles: form.styles,
    };
}

function parseToIsoDate(input: string): string {
    const s = input.trim().replace(/년\s*/g, "-").replace(/월\s*/g, "-").replace(/일/g, "");
    if (/^\d{8}$/.test(s)) {
        return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`;
    }
    const match = s.match(/^(\d{4})[.\s\/\-](\d{1,2})[.\s\/\-](\d{1,2})$/);
    if (match) {
        return `${match[1]}-${match[2].padStart(2, "0")}-${match[3].padStart(2, "0")}`;
    }
    return s;
}



function isValidIsoDate(input: string): boolean {
    const parsed = parseToIsoDate(input);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(parsed)) return false;
    const d = new Date(parsed);
    return !isNaN(d.getTime());
}

export function ExhibitCreateForm() {
    const t = useTranslations("exhibit");
    const tCommon = useTranslations("common");
    const router = useRouter();
    const [form, setForm] = useState<ExhibitFormState>(() => {
        if (typeof window === "undefined") return INITIAL_FORM;
        const saved = sessionStorage.getItem(DRAFT_KEY);
        if (!saved) return INITIAL_FORM;
        try {
            return JSON.parse(saved) as ExhibitFormState;
        } catch {
            return INITIAL_FORM;
        }
    });
    const [cancelOpen, setCancelOpen] = useState(false);
    const createMutation = useCreateExhibit();
    const searchParams = useSearchParams();
    const reportId = searchParams.get("reportId");


    const { data: countries = [] } = useQuery(overseasCountriesQueryOptions);
    const { data: regions = [] } = useQuery(domesticRegionsQueryOptions);

    const { data: genreNames = [] } = useQuery({
        ...keywordsQueryOptions,
        select: (keywords) => keywordNamesOf(keywords, "GENRE"),
    });
    const { data: styleNames = [] } = useQuery({
        ...keywordsQueryOptions,
        select: (keywords) => keywordNamesOf(keywords, "STYLE"),
    });

    const statusOptions = EXHIBIT_STATUSES.map((value) => ({ value, label: t(`status.${value}`) }));
    const countryOptions = [
        { value: undefined, label: t("form.countryPlaceholder") },
        ...countries.map((c) => ({ value: c, label: c })),
    ];
    const regionOptions = [
        { value: undefined, label: t("form.regionPlaceholder") },
        ...regions.map((r) => ({ value: r, label: r })),
    ];

    const setField = <K extends keyof ExhibitFormState>(key: K, value: ExhibitFormState[K]) => {
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    const isSubmitting = createMutation.isPending;

    const isLatLngValid =
        form.latitude.trim() !== "" && Number.isFinite(Number(form.latitude.trim())) &&
        form.longitude.trim() !== "" && Number.isFinite(Number(form.longitude.trim()));

    const valid = isFormValid(form) && isLatLngValid;

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if (!valid || isSubmitting) return;
        createMutation.mutate(
            { ...toCreatePayload(form), exhibitReportId: reportId ? Number(reportId) : undefined },
            { onSuccess: () => router.push("/admin/exhibits") },
        );
    };

    useEffect(() => {
        sessionStorage.setItem(DRAFT_KEY, JSON.stringify(form));
    }, [form]);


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
                    <FormField label={t("form.startDate")}>
                        <input
                            type="date"
                            value={form.startDate}
                            onChange={(e) => setField("startDate", e.target.value)}
                            onPaste={(e) => {
                                const iso = parseToIsoDate(e.clipboardData.getData("text"));
                                if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
                                    e.preventDefault();
                                    setField("startDate", iso);
                                }
                            }}
                            className={INPUT_CLASS}
                        />
                    </FormField>
                    <FormField label={t("form.endDate")}>
                        <input
                            type="date"
                            value={form.endDate}
                            onChange={(e) => setField("endDate", e.target.value)}
                            onPaste={(e) => {
                                const iso = parseToIsoDate(e.clipboardData.getData("text"));
                                if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
                                    e.preventDefault();
                                    setField("endDate", iso);
                                }
                            }}
                            className={INPUT_CLASS}
                        />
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

                <label className="flex items-center gap-2 text-body-02-regular text-text-primary">
                    <input
                        type="checkbox"
                        checked={form.isDomestic}
                        onChange={(e) => {
                            const domestic = e.target.checked;
                            setForm((prev) => ({
                                ...prev,
                                isDomestic: domestic,
                                country: domestic ? DOMESTIC_COUNTRY : "",
                                region: domestic ? prev.region : "",
                            }));
                        }}
                        className="h-4 w-4"
                    />
                    <span>{t("form.isDomestic")}</span>
                </label>

                <div className="grid grid-cols-2 gap-4">
                    <FormField label={t("fields.country")} required>
                        {form.isDomestic ? (
                            <input
                                type="text"
                                value={DOMESTIC_COUNTRY}
                                disabled
                                className={`${INPUT_CLASS} bg-gray-50 text-text-secondary`}
                            />
                        ) : (
                            <FilterDropdown
                                placeholder={t("form.countryPlaceholder")}
                                options={countryOptions}
                                value={form.country || undefined}
                                onChange={(v) => setField("country", v ?? "")}
                                className="w-full"
                            />
                        )}
                    </FormField>
                    <FormField label={t("fields.region")}>
                        {form.isDomestic ? (
                            <FilterDropdown
                                placeholder={t("form.regionPlaceholder")}
                                options={regionOptions}
                                value={form.region || undefined}
                                onChange={(v) => setField("region", v ?? "")}
                                className="w-full"
                            />
                        ) : (
                            <input
                                type="text"
                                value={form.region}
                                onChange={(e) => setField("region", e.target.value)}
                                placeholder={t("form.regionInputPlaceholder")}
                                className={INPUT_CLASS}
                            />
                        )}
                    </FormField>
                </div>

                <FormField label={t("fields.address")}>
                    <input type="text" value={form.address}
                        onChange={(e) => setField("address", e.target.value)}
                        className={INPUT_CLASS} />
                </FormField>
                <div className="grid grid-cols-2 gap-4">
                    <FormField label={t("fields.latitude")} required>
                        <input type="text" inputMode="decimal" value={form.latitude}
                            onChange={(e) => setField("latitude", e.target.value)}
                            placeholder="37.5665"
                            className={INPUT_CLASS} />
                    </FormField>
                    <FormField label={t("fields.longitude")} required>
                        <input type="text" inputMode="decimal" value={form.longitude}
                            onChange={(e) => setField("longitude", e.target.value)}
                            placeholder="126.9780"
                            className={INPUT_CLASS} />
                    </FormField>
                </div>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">{t("sections.media")}</h2>
                <div className="grid grid-cols-2 gap-4">
                    <FormField label={t("fields.posterUrl")}>
                        <input type="url" value={form.posterUrl}
                            onChange={(e) => setField("posterUrl", e.target.value)}
                            placeholder="https://..."
                            className={INPUT_CLASS} />
                    </FormField>
                    <FormField label={t("fields.ticketUrl")}>
                        <input type="url" value={form.ticketUrl}
                            onChange={(e) => setField("ticketUrl", e.target.value)}
                            placeholder="https://..."
                            className={INPUT_CLASS} />
                    </FormField>
                </div>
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
                        placeholder={t("form.createOpeningHoursPlaceholder")}
                        className={INPUT_CLASS}
                    />
                </FormField>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">{t("sections.category")}</h2>
                <div className="grid grid-cols-2 gap-4">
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
                </div>
            </section>

            {createMutation.isError && (
                <p className="text-body-02-regular text-red-500">
                    {getApiErrorMessage(createMutation.error) ?? t("form.submitFailed")}
                </p>
            )}

            <div className="flex justify-end gap-2">
                <button
                    type="button"
                    onClick={() => setCancelOpen(true)}
                    disabled={isSubmitting}
                    className="rounded-md border border-gray-200 px-5 py-2 text-body-02-regular text-text-primary hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    {tCommon("cancel")}
                </button>
                <button
                    type="submit"
                    disabled={!valid || isSubmitting}
                    className="rounded-md bg-primary-300 px-5 py-2 text-body-02-regular text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    {isSubmitting ? tCommon("registering") : tCommon("register")}
                </button>
            </div>

            <ConfirmDialog
                open={cancelOpen}
                title={t("form.leaveTitle")}
                description={t("form.leaveDescription")}
                confirmLabel={t("form.leaveConfirm")}
                onConfirm={() => router.push("/admin/exhibits")}
                onCancel={() => setCancelOpen(false)}
            />
        </form>
    );
}