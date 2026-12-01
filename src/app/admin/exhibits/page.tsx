import { Suspense } from "react";
import type { Metadata } from "next";
import { ExhibitListSection } from "@/features/exhibit-list/ui/exhibit-list-section";

export const metadata: Metadata = {
    title: "전시 관리",
    description: "ARTTRIP 관리자 페이지 - 전시 관리",
};


export default function AdminExhibitsPage() {
    return (
        <div className="flex flex-col gap-6 p-10">
            <header className="flex items-center justify-between">
                <h1 className="text-headline font-bold text-text-primary">전시 목록</h1>
            </header>
            <section className="rounded-2xl border border-gray-50 bg-gray-0 p-8">
                <Suspense fallback={<ExhibitListSkeleton />}>
                    <ExhibitListSection />
                </Suspense>
            </section>
        </div>
    )
}

function ExhibitListSkeleton() {
    return (
        <div className="flex flex-col gap-3">
            {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="h-12 animate-pulse bg-gray-50" />
            ))}
        </div>
    );
}