"use client";

import { useExhibitDetail } from "@/features/exhibit-edit/model/use-exhibit-detail";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HtmlContent } from "@/shared/ui/html-content";

interface ExhibitDetailModalProps {
    exhibitId: number | null;
    open: boolean;
    onClose: () => void;
}

export function ExhibitDetailModal({ exhibitId, open, onClose }: ExhibitDetailModalProps) {
    return (
        <Dialog open={open} onOpenChange={(v) => { if (!v) onClose(); }}>
            <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
                {exhibitId != null && <ModalBody exhibitId={exhibitId} onClose={onClose} />}
            </DialogContent>
        </Dialog>
    );
}

function ModalBody({ exhibitId, onClose }: { exhibitId: number; onClose: () => void }) {
    const { data, isLoading, isError } = useExhibitDetail(exhibitId);

    return (
        <>
            <DialogHeader>
                <DialogTitle>{data?.title ?? "전시 상세"}</DialogTitle>
            </DialogHeader>

            {isLoading && (
                <p className="py-8 text-center text-body-02-regular text-text-secondary">불러오는 중...</p>
            )}
            {isError && (
                <p className="py-8 text-center text-body-02-regular text-red-500">불러오기 실패</p>
            )}
            {data && (
                <div className="flex flex-col gap-6">
                    {data.posterUrl && <PosterImage url={data.posterUrl} title={data.title} />}

                    <DetailSection title="기본 정보">
                        <DetailRow label="제목" value={data.title} />
                        <DetailRow label="설명" value={data.description} html />
                        <DetailRow label="상태" value={STATUS_LABEL[data.status]} />
                    </DetailSection>

                    <DetailSection title="일정">
                        <div className="grid grid-cols-2 gap-3">
                            <DetailRow label="시작일" value={data.startDate} />
                            <DetailRow label="종료일" value={data.endDate} />
                        </div>
                    </DetailSection>

                    <DetailSection title="장소">
                        <div className="grid grid-cols-2 gap-3">
                            <DetailRow label="전시관명" value={data.exhibitHallName} />
                            <DetailRow label="국내 여부" value={data.isDomestic ? "국내" : "해외"} />
                            <DetailRow label="국가" value={data.country} />
                            <DetailRow label="지역" value={data.region} />
                            <DetailRow label="주소" value={data.address} />
                            <DetailRow label="전화번호" value={data.phone} />
                        </div>
                        <DetailRow label="영업시간" value={data.openingHours} multiline />
                    </DetailSection>

                    <DetailSection title="분류">
                        <div className="grid grid-cols-2 gap-3">
                            <DetailRow label="장르" value={data.genres?.join(", ")} />
                            <DetailRow label="스타일" value={data.styles?.join(", ")} />
                        </div>
                    </DetailSection>

                    {data.ticketUrl?.startsWith("https://") && (
                        <a
                            href={data.ticketUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-body-02-regular text-primary-300 underline underline-offset-2"
                        >
                            예약 링크 바로가기
                        </a>
                    )}

                    <div className="flex justify-end gap-2 border-t border-gray-100 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-md border border-gray-200 px-4 py-2 text-body-02-regular text-text-primary hover:bg-gray-50"
                        >
                            닫기
                        </button>
                        <Link
                            href={`/admin/exhibits/${exhibitId}/edit`}
                            onClick={onClose}
                            className="rounded-md bg-primary-300 px-4 py-2 text-body-02-regular text-white hover:opacity-90"
                        >
                            수정하기
                        </Link>
                    </div>
                </div>
            )}
        </>
    );
}

const STATUS_LABEL: Record<string, string> = {
    UPCOMING: "전시 예정",
    ONGOING: "진행 중",
    ENDING_SOON: "마감 임박",
    FINISHED: "전시 종료",
};

function DetailSection({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="flex flex-col gap-3">
            <h3 className="text-body-01-bold text-text-primary">{title}</h3>
            {children}
        </section>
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
    return (
        <div className="flex flex-col gap-0.5">
            <dt className="text-body-02-bold text-text-primary">{label}</dt>
            <dd className={`text-body-02-regular text-text-secondary ${multiline ? "whitespace-pre-line" : ""}`}>
                {html && value ? <HtmlContent html={value} /> : value || "-"}
            </dd>
        </div>
    );
}

function PosterImage({ url, title }: { url: string; title: string }) {
    const [errored, setErrored] = useState(false);

    if (errored) {
        return (
            <div className="flex h-40 w-full items-center justify-center rounded-lg border border-gray-100 bg-gray-50 text-body-02-regular text-text-secondary">
                이미지를 불러올 수 없습니다.
            </div>
        );
    }

    return (
        <div className="flex justify-center">
            <Image
                src={url}
                alt={title}
                width={320}
                height={480}
                unoptimized
                onError={() => setErrored(true)}
                referrerPolicy="no-referrer"
                className="h-auto max-h-[320px] w-auto rounded-lg border border-gray-100 object-contain"
            />
        </div>
    );
}
