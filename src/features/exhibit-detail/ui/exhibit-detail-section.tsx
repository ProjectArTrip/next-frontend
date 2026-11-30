"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useExhibitDetail } from "@/features/exhibit-edit/model/use-exhibit-detail";
import type { ExhibitDetail } from "@/entities/exhibit/model/types";
import { HtmlContent } from "@/shared/ui/html-content";

interface ExhibitDetailSectionProps {
    exhibitId: number;
}

export function ExhibitDetailSection({ exhibitId }: ExhibitDetailSectionProps) {
    const { data, isLoading, isError, error } = useExhibitDetail(exhibitId);

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <Link
                    href="/admin/exhibits"
                    className="flex w-fit items-center gap-2 text-headline-04 font-bold text-text-primary hover:opacity-80"
                >
                    <ChevronLeft className="h-6 w-6" />
                    전시 상세
                </Link>
                {data && (
                    <Link
                        href={`/admin/exhibits/${exhibitId}/edit`}
                        className="rounded-md bg-primary-300 px-4 py-2 text-body-02-regular text-white hover:opacity-90"
                    >
                        수정하기
                    </Link>
                )}
            </div>

            {isLoading && (
                <p className="text-body-01-regular text-text-secondary">불러오는 중...</p>
            )}
            {isError && (
                <p className="text-body-01-regular text-red-500">
                    에러: {error instanceof Error ? error.message : "알 수 없는 오류"}
                </p>
            )}
            {data && <ExhibitDetailView exhibit={data} />}
        </div>
    );
}

function ExhibitDetailView({ exhibit }: { exhibit: ExhibitDetail }) {
    const statusLabel: Record<string, string> = {
        UPCOMING: "전시 예정",
        ONGOING: "진행 중",
        ENDING_SOON: "마감 임박",
        FINISHED: "전시 종료",
    };

    return (
        <div className="flex flex-col gap-8">
            {exhibit.posterUrl && (
                <div className="flex justify-center">
                    <Image
                        src={exhibit.posterUrl}
                        alt={exhibit.title}
                        width={320}
                        height={480}
                        unoptimized
                        className="h-auto max-h-[480px] w-auto rounded-xl border border-gray-100 object-contain shadow-sm"
                    />
                </div>
            )}

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">기본 정보</h2>
                <dl className="grid grid-cols-1 gap-3">
                    <DetailRow label="제목" value={exhibit.title} />
                    <DetailRow label="설명" value={exhibit.description} html />
                    <DetailRow label="상태" value={statusLabel[exhibit.status] ?? exhibit.status} />
                </dl>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">일정</h2>
                <dl className="grid grid-cols-2 gap-3">
                    <DetailRow label="시작일" value={exhibit.startDate} />
                    <DetailRow label="종료일" value={exhibit.endDate} />
                </dl>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">장소</h2>
                <dl className="grid grid-cols-2 gap-3">
                    <DetailRow label="전시관명" value={exhibit.exhibitHallName} />
                    <DetailRow label="국내 여부" value={exhibit.isDomestic ? "국내" : "해외"} />
                    <DetailRow label="국가" value={exhibit.country} />
                    <DetailRow label="지역" value={exhibit.region} />
                    <DetailRow label="주소" value={exhibit.address} />
                    <DetailRow label="위도" value={exhibit.latitude != null ? String(exhibit.latitude) : "-"} />
                    <DetailRow label="경도" value={exhibit.longitude != null ? String(exhibit.longitude) : "-"} />
                </dl>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">미디어</h2>
                <dl className="grid grid-cols-1 gap-3">
                    <DetailRow label="포스터 URL" value={exhibit.posterUrl} />
                    <DetailRow label="예약 링크" value={exhibit.ticketUrl} />
                </dl>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">운영 정보</h2>
                <dl className="grid grid-cols-2 gap-3">
                    <DetailRow label="전화번호" value={exhibit.phone} />
                    <DetailRow label="영업시간" value={exhibit.openingHours} multiline />
                </dl>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-body-01-bold text-text-primary">분류</h2>
                <dl className="grid grid-cols-2 gap-3">
                    <DetailRow label="장르" value={exhibit.genres?.join(", ")} />
                    <DetailRow label="스타일" value={exhibit.styles?.join(", ")} />
                </dl>
            </section>
        </div>
    );
}

function DetailRow({
    label,
    value,
    multiline = false,
    html = false,
}: {
    label: string;
    value?: string | null;
    multiline?: boolean;
    html?: boolean;
}) {
    const wrapClass = multiline ? "whitespace-pre-line" : html ? "" : "truncate";

    return (
        <div className="flex flex-col gap-0.5">
            <dt className="text-body-02-bold text-text-primary">{label}</dt>
            <dd className={`text-body-02-regular text-text-secondary ${wrapClass}`}>
                {html && value ? <HtmlContent html={value} /> : value || "-"}
            </dd>
        </div>
    );
}