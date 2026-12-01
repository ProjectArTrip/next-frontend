import { ExhibitDetailSection } from "@/features/exhibit-detail/ui/exhibit-detail-section";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
    title: "전시 상세",
    description: "ARTTRIP 관리자 페이지 - 전시 상세",
};

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function AdminExhibitDetailPage({ params }: PageProps) {
    const { id } = await params;
    const exhibitId = Number(id);

    if (!Number.isInteger(exhibitId) || exhibitId <= 0) {
        notFound();
    }

    return (
        <div className="p-10">
            <section className="rounded-2xl border border-gray-50 bg-gray-0 p-8">
                <ExhibitDetailSection exhibitId={exhibitId} />
            </section>
        </div>
    );
}