import { CsvUploadSection } from "@/features/exhibit-xlsx-upload/ui/xlsx-upload-section";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "전시 등록",
    description: "ARTTRIP 관리자 페이지 - 전시 CSV 일괄 등록",
};

export default function AdminExhibitsNewPage() {
    return (
        <div className="p-10">
            <section className="rounded-2xl border border-gray-50 bg-gray-0 p-8">
                <CsvUploadSection />
                
            </section>
            
        </div>
    );
}