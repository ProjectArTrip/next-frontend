import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { CurationForm } from "@/features/curation-write/ui/curation-form";

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations("page.curationCreate");
    return { title: t("title"), description: t("description") };
}

export default async function CurationCreatePage() {
    const t = await getTranslations("page.curationCreate");
    return (
        <div className="flex flex-col gap-6 p-10">
            <header>
                <h1 className="text-headline font-bold text-text-primary">{t("title")}</h1>
            </header>
            <section className="rounded-2xl border border-gray-50 bg-gray-0 p-8">
                <CurationForm />
            </section>
        </div>
    );
}