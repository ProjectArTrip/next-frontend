import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { CurationEditSection } from "@/features/curation-write/ui/curation-edit-section";

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations("page.curationEdit");
    return { title: t("title"), description: t("description") };
}

export default async function CurationEditPage({ params }: { params: Promise<{ id: string }> }) {
    const t = await getTranslations("page.curationEdit");
    const { id } = await params;
    return (
        <div className="flex flex-col gap-6 p-10">
            <header>
                <h1 className="text-headline font-bold text-text-primary">{t("title")}</h1>
            </header>
            <section className="rounded-2xl border border-gray-50 bg-gray-0 p-8">
                <CurationEditSection curationId={Number(id)} />
            </section>
        </div>
    );
}