import type { Metadata } from "next";
import { CurationEditSection } from "@/features/curation-write/ui/curation-edit-section";

export const metadata: Metadata = {
    title: "큐레이션 수정",
    description: "ARTTRIP 관리자 페이지 - 큐레이션 수정",
};

export default async function CurationEditPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return (
        <div className="flex flex-col gap-6 p-10">
            <header>
                <h1 className="text-headline font-bold text-text-primary">큐레이션 수정</h1>
            </header>
            <section className="rounded-2xl border border-gray-50 bg-gray-0 p-8">
                <CurationEditSection curationId={Number(id)} />
            </section>
        </div>
    );
}