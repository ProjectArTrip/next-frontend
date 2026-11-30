import type { Metadata } from "next";
import { OpenDataImportSection } from "@/features/exhibit-xlsx-upload/ui/open-data-import-section";

export const metadata: Metadata = {
    title: "공공 데이터 전시 가져오기",
    description: "ARTTRIP 관리자 페이지 - 공공 데이터 전시 가져오기",
};

export default function AdminExhibitsOpenDataPage() {
    return (
        <div className="p-10">
            <section className="rounded-2xl border border-gray-50 bg-gray-0 p-8">
                <OpenDataImportSection />
            </section>
        </div>
    );
}