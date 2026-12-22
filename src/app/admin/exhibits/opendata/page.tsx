import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { OpenDataImportSection } from "@/features/exhibit-xlsx-upload/ui/open-data-import-section";

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations("page.exhibitOpenData");
    return { title: t("title"), description: t("description") };
}

export default function AdminExhibitsOpenDataPage() {
    return (
        <div className="p-10">
            <section className="rounded-2xl border border-gray-50 bg-gray-0 p-8">
                <OpenDataImportSection />
            </section>
        </div>
    );
}