import { CsvUploadSection } from "@/features/exhibit-xlsx-upload/ui/xlsx-upload-section";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations("page.exhibitImport");
    return { title: t("title"), description: t("description") };
}

export default function AdminExhibitsNewPage() {
    return (
        <div className="p-10">
            <section className="rounded-2xl border border-gray-50 bg-gray-0 p-8">
                <CsvUploadSection />
                
            </section>
            
        </div>
    );
}