import type { Metadata } from "next";
import { CurationForm } from "@/features/curation-write/ui/curation-form";

export const metadata: Metadata = {
    title: "큐레이션 등록",
    description: "ARTTRIP 관리자 페이지 - 큐레이션 등록",
};

export default function CurationCreatePage() {
    return (
        <div className="flex flex-col gap-6 p-10">
            <header>
                <h1 className="text-headline font-bold text-text-primary">큐레이션 등록</h1>
            </header>
            <section className="rounded-2xl border border-gray-50 bg-gray-0 p-8">
                <CurationForm />
            </section>
        </div>
    );
}