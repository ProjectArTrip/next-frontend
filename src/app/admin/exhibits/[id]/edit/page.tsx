import { ExhibitEditSection } from "@/features/exhibit-edit/ui/exhibit-edit-section";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { toSafeAdminPath } from "@/shared/lib/safe-url";

export const metadata: Metadata = {
    title: "전시 수정",
    description: "ARTTRIP 관리자 페이지 - 전시 정보 수정",
};

interface PageProps {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ returnUrl?: string | string[] }>;
}

export default async function AdminExhibitEditPage({ params, searchParams }: PageProps) {
    const { id } = await params;
    const { returnUrl } = await searchParams;
    const exhibitId = Number(id);

    if (!Number.isInteger(exhibitId) || exhibitId <= 0) {
        notFound();
    }
    return (
        <div className="p-10">
            <section className="rounded-2xl border border-gray-50 bg-gray-0 p-8">
                <ExhibitEditSection exhibitId={exhibitId} returnUrl={toSafeAdminPath(returnUrl) ?? "/admin/exhibits"} />
            </section>
        </div>
    )
}