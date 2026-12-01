"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { keywordsQueryOptions } from "@/entities/keyword/api/keywords-query";
import { keywordNamesOf } from "@/entities/keyword/model/types";
import type { ExhibitStatus } from "@/entities/exhibit/model/types";
import type { ExhibitFormState } from "@/features/exhibit-edit/model/use-exhibit-form";
import { isFormValid } from "@/features/exhibit-edit/model/use-exhibit-form";
import type { CreateExhibitPayload } from "@/entities/exhibit/api/create-exhibit";
import { useCreateExhibit } from "@/features/exhibit-create/model/use-create-exhibit";
import { domesticRegionsQueryOptions, overseasCountriesQueryOptions } from "@/entities/exhibit/api/location-query";
import { FormField } from "@/shared/ui/form-field";
import { FilterDropdown } from "@/shared/ui/filter-dropdown";
import { MultiSelectChips } from "@/shared/ui/multi-select-chips";
import { ConfirmDialog } from "@/shared/ui/confirm-dialog";
import { getApiErrorMessage } from "@/shared/api/error-message";

const DEFAULT_URL = "https://...xn--2o2b/";

const STATUS_OPTIONS: { value: ExhibitStatus; label: string }[] = [
    { value: "UPCOMING", label: "전시 예정" },
    { value: "ONGOING", label: "진행 중" },
    { value: "ENDING_SOON", label: "마감 임박" },
    { value: "FINISHED", label: "전시 종료" },
];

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

function extractErrorMessage(error: unknown): string {
    return getApiErrorMessage(error) ?? "처리 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.";
}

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

    const countryOptions = [
        { value: undefined, label: "국가 선택" },
        ...countries.map((c) => ({ value: c, label: c })),
    ];
    const regionOptions = [
        { value: undefined, label: "지역 선택" },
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
                <h2 className="text-body-01-bold text-text-primary">기본 정보</h2>
                <FormField label="제목" required>
                    <input type="text" value={form.title}
                        onChange={(e) => setField("title", e.target.value)}
                        className={INPUT_CLASS} />
                </FormField>
                <FormField label="설명">
                    <textarea value={form.description}
                        onChange={(e) => setField("description", e.target.value)}
                        rows={4} className={INPUT_CLASS} />
                </FormField>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">일정 및 상태</h2>
                <div className="grid grid-cols-2 gap-4">
                    <FormField label="전시 시작일">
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
                    <FormField label="전시 종료일">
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
                <FormField label="상태" required>
                    <FilterDropdown
                        placeholder="상태 선택"
                        options={STATUS_OPTIONS}
                        value={form.status}
                        onChange={(v) => { if (v) setField("status", v); }}
                        className="w-full"
                    />
                </FormField>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">장소</h2>
                <FormField label="전시관명" required>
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
                                country: domestic ? "한국" : "",
                                region: domestic ? prev.region : "",
                            }));
                        }}
                        className="h-4 w-4"
                    />
                    <span>국내 전시</span>
                </label>

                <div className="grid grid-cols-2 gap-4">
                    <FormField label="국가" required>
                        {form.isDomestic ? (
                            <input
                                type="text"
                                value="한국"
                                disabled
                                className={`${INPUT_CLASS} bg-gray-50 text-text-secondary`}
                            />
                        ) : (
                            <FilterDropdown
                                placeholder="국가 선택"
                                options={countryOptions}
                                value={form.country || undefined}
                                onChange={(v) => setField("country", v ?? "")}
                                className="w-full"
                            />
                        )}
                    </FormField>
                    <FormField label="지역">
                        {form.isDomestic ? (
                            <FilterDropdown
                                placeholder="지역 선택"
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
                                placeholder="지역 입력"
                                className={INPUT_CLASS}
                            />
                        )}
                    </FormField>
                </div>

                <FormField label="주소">
                    <input type="text" value={form.address}
                        onChange={(e) => setField("address", e.target.value)}
                        className={INPUT_CLASS} />
                </FormField>
                <div className="grid grid-cols-2 gap-4">
                    <FormField label="위도" required>
                        <input type="text" inputMode="decimal" value={form.latitude}
                            onChange={(e) => setField("latitude", e.target.value)}
                            placeholder="37.5665"
                            className={INPUT_CLASS} />
                    </FormField>
                    <FormField label="경도" required>
                        <input type="text" inputMode="decimal" value={form.longitude}
                            onChange={(e) => setField("longitude", e.target.value)}
                            placeholder="126.9780"
                            className={INPUT_CLASS} />
                    </FormField>
                </div>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">미디어</h2>
                <div className="grid grid-cols-2 gap-4">
                    <FormField label="포스터 URL">
                        <input type="url" value={form.posterUrl}
                            onChange={(e) => setField("posterUrl", e.target.value)}
                            placeholder="https://..."
                            className={INPUT_CLASS} />
                    </FormField>
                    <FormField label="예약 링크">
                        <input type="url" value={form.ticketUrl}
                            onChange={(e) => setField("ticketUrl", e.target.value)}
                            placeholder="https://..."
                            className={INPUT_CLASS} />
                    </FormField>
                </div>
            </section>
            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">운영 정보</h2>
                <FormField label="전화번호">
                    <input type="text" value={form.phone}
                        onChange={(e) => setField("phone", e.target.value)}
                        className={INPUT_CLASS} />
                </FormField>
                <FormField label="영업시간">
                    <textarea
                        value={form.openingHours}
                        onChange={(e) => setField("openingHours", e.target.value)}
                        rows={3}
                        placeholder={"월 - 금 10:00 - 19:00 \n토-일 10:00 - 18:00"}
                        className={INPUT_CLASS}
                    />
                </FormField>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">분류</h2>
                <div className="grid grid-cols-2 gap-4">
                    <FormField label="장르">
                        <MultiSelectChips
                            options={genreNames}
                            value={form.genres}
                            onChange={(next) => setField("genres", next)}
                            placeholder="장르 선택"
                        />
                    </FormField>
                    <FormField label="스타일">
                        <MultiSelectChips
                            options={styleNames}
                            value={form.styles}
                            onChange={(next) => setField("styles", next)}
                            placeholder="스타일 선택"
                        />
                    </FormField>
                </div>
            </section>

            {createMutation.isError && (
                <p className="text-body-02-regular text-red-500">
                    {extractErrorMessage(createMutation.error)}
                </p>
            )}

            <div className="flex justify-end gap-2">
                <button
                    type="button"
                    onClick={() => setCancelOpen(true)}
                    disabled={isSubmitting}
                    className="rounded-md border border-gray-200 px-5 py-2 text-body-02-regular text-text-primary hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    취소
                </button>
                <button
                    type="submit"
                    disabled={!valid || isSubmitting}
                    className="rounded-md bg-primary-300 px-5 py-2 text-body-02-regular text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    {isSubmitting ? "등록 중..." : "등록"}
                </button>
            </div>

            <ConfirmDialog
                open={cancelOpen}
                title="작성 중인 내용이 사라집니다"
                description="저장하지 않고 목록으로 돌아가시겠습니까?"
                confirmLabel="나가기"
                onConfirm={() => router.push("/admin/exhibits")}
                onCancel={() => setCancelOpen(false)}
            />
        </form>
    );
}