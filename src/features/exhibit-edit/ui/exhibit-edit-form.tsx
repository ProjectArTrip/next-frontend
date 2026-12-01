
"use client";

import type { ExhibitDetail, ExhibitStatus } from "@/entities/exhibit/model/types";
import Image from "next/image";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { isFormValid, toUpdatePayload, useExhibitForm } from "../model/use-exhibit-form";
import { useUpdateExhibit } from "../model/use-update-exhibit";
import { FormField } from "@/shared/ui/form-field";
import { FilterDropdown } from "@/shared/ui/filter-dropdown";
import { useDeleteExhibit } from "@/features/exhibit-list/model/use-delete-exhibit";
import { ConfirmDialog } from "@/shared/ui/confirm-dialog";
import { MultiSelectChips } from "@/shared/ui/multi-select-chips";
import { keywordsQueryOptions } from "@/entities/keyword/api/keywords-query";
import { useQuery } from "@tanstack/react-query";
import { keywordNamesOf } from "@/entities/keyword/model/types";

const UPDATE_ERROR_MESSAGE = "처리 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.";

const STATUS_OPTIONS: { value: ExhibitStatus; label: string }[] = [
    { value: "UPCOMING", label: "전시 예정" },
    { value: "ONGOING", label: "진행 중" },
    { value: "ENDING_SOON", label: "마감 임박" },
    { value: "FINISHED", label: "전시 종료" },
];

const INPUT_CLASS = "rounded-md border border-gray-200 px-3 py-2 text-body-02-regular outline-none focus:border-primary-300";

interface ExhibitEditFormProps {
    initial: ExhibitDetail;
    returnUrl: Route;
}



export function ExhibitEditForm({ initial, returnUrl }: ExhibitEditFormProps) {
    const router = useRouter();
    const { form, setField, isDirty } = useExhibitForm(initial);
    const updateMutation = useUpdateExhibit(initial.exhibitId);
    const deleteMutation = useDeleteExhibit();
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [cancelOpen, setCancelOpen] = useState(false);

    const valid = isFormValid(form);
    const isSubmitting = updateMutation.isPending;
    const isDeleting = deleteMutation.isPending;

    const handleDelete = () => {
        deleteMutation.mutate(initial.exhibitId, {
            onSuccess: () => {
                setDeleteOpen(false);
                router.push(returnUrl);
            },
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
                    <FormField label="전시 시작일" required>
                        <input type="date" value={form.startDate}
                            onChange={(e) => setField("startDate", e.target.value)}
                            className={INPUT_CLASS} />
                    </FormField>
                    <FormField label="전시 종료일" required>
                        <input type="date" value={form.endDate}
                            onChange={(e) => setField("endDate", e.target.value)}
                            className={INPUT_CLASS} />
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
                <div className="grid grid-cols-2 gap-4">
                    <FormField label="국가" required>
                        <input type="text" value={form.country}
                            onChange={(e) => setField("country", e.target.value)}
                            className={INPUT_CLASS} />
                    </FormField>
                    <FormField label="지역">
                        <input type="text" value={form.region}
                            onChange={(e) => setField("region", e.target.value)}
                            className={INPUT_CLASS} />
                    </FormField>
                </div>
                <FormField label="주소">
                    <input type="text" value={form.address}
                        onChange={(e) => setField("address", e.target.value)}
                        className={INPUT_CLASS} />
                </FormField>
                <div className="grid grid-cols-2 gap-4">
                    <FormField label="위도">
                        <input type="text" inputMode="decimal" value={form.latitude}
                            onChange={(e) => setField("latitude", e.target.value)}
                            className={INPUT_CLASS} />
                    </FormField>
                    <FormField label="경도">
                        <input type="text" inputMode="decimal" value={form.longitude}
                            onChange={(e) => setField("longitude", e.target.value)}
                            className={INPUT_CLASS} />
                    </FormField>
                </div>
                <label className="flex items-center gap-2 text-body-02-regular text-text-primary">
                    <input type="checkbox" checked={form.isDomestic}
                        onChange={(e) => setField("isDomestic", e.target.checked)}
                        className="h-4 w-4" />
                    <span>국내 전시</span>
                </label>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">미디어</h2>
                <FormField label="포스터 URL">
                    <div className="flex gap-3">
                        <input type="url" value={form.posterUrl}
                            onChange={(e) => setField("posterUrl", e.target.value)}
                            placeholder="https://..."
                            className={`${INPUT_CLASS} flex-1`} />
                        <PosterPreview url={form.posterUrl} />
                    </div>
                </FormField>
                <FormField label="예약 링크">
                    <input type="url" value={form.ticketUrl}
                        onChange={(e) => setField("ticketUrl", e.target.value)}
                        placeholder="https://..."
                        className={INPUT_CLASS} />
                </FormField>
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
                        className={INPUT_CLASS}
                        placeholder={"월-급 10:00 - 19:00 \n 토-일 10:00 - 18:00"}
                    />
                </FormField>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">분류</h2>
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
            </section>

            {updateMutation.isError && (
                <p className="text-body-02-regular text-red-500">
                    {UPDATE_ERROR_MESSAGE}
                </p>
            )}

            <div className="flex justify-end gap-2">
                <button
                    type="button"
                    onClick={() => setDeleteOpen(true)}
                    disabled={isSubmitting || isDeleting}
                    className="rounded-md border border-gray-200 px-5 py-2 text-body-02-regular text-text-primary hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    삭제
                </button>
                <button
                    type="submit"
                    disabled={!valid || isSubmitting || isDeleting}
                    className="rounded-md bg-primary-300 px-5 py-2 text-body-02-regular text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    {isSubmitting ? "등록 중..." : "등록"}
                </button>
                <button
                    type="button"
                    onClick={handleCancel}
                    disabled={isSubmitting || isDeleting}
                    className="rounded-md border border-gray-200 px-5 py-2 text-body-02-regular text-text-primary hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    취소
                </button>
            </div>

            <ConfirmDialog
                open={deleteOpen}
                title="전시를 삭제하시겠습니까?"
                description={`"${initial.title}" 전시가 목록에서 제거됩니다.`}
                confirmLabel={isDeleting ? "삭제 중..." : "삭제"}
                confirmVariant="danger"
                onConfirm={handleDelete}
                onCancel={() => setDeleteOpen(false)}
            />

            <ConfirmDialog
                open={cancelOpen}
                title="작성 중인 내용이 사라집니다"
                description="저장하지 않고 목록으로 돌아가시겠습니까?"
                confirmLabel="나가기"
                onConfirm={handleConfirmCancel}
                onCancel={() => setCancelOpen(false)}
            />
        </form>
    );
}

function PosterPreview({ url }: { url: string }) {
    const [failedUrl, setFailedUrl] = useState<string | null>(null);
    const errored = failedUrl === url;

    if (!url || errored) {
        return (
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md border border-gray-100 bg-gray-50 text-body-03-regular text-text-secondary">
                -
            </div>
        );
    }

    // unoptimized: 포스터는 출처 도메인이 정해지지 않은 외부 URL이라 최적화 서버를 거치지 않고 원본을 그대로 쓴다
    return (
        <Image
            src={url}
            alt="포스터 미리보기"
            width={64}
            height={64}
            unoptimized
            onError={() => setFailedUrl(url)}
            className="h-16 w-16 shrink-0 rounded-md border border-gray-100 object-cover"
        />
    );
}