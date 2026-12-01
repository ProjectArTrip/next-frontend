import { Suspense } from "react";
import { ExhibitCreateSection } from "@/features/exhibit-create/ui/exhibit-create-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "전시 등록",
    description: "ARTTRIP 관리자 페이지 - 전시 단건 등록",
};

export default function AdminExhibitCreatePage() {
    return (
        <div className="p-10">
            <section className="rounded-2xl border border-gray-50 bg-gray-0 p-8">
                <Suspense fallback={null}>
                    <ExhibitCreateSection />
                </Suspense>
            </section>
        </div>
    );
}