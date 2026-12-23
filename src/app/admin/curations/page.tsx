import { Suspense } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { CurationListSection } from "@/features/curation-list/ui/curation-list-section";
import { ListSkeleton } from "@/shared/ui/skeleton";

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations("page.curations");
    return { title: t("title"), description: t("description") };
}

export default async function AdminCurationsPage() {
    const t = await getTranslations("page.curations");
    return (
        <div className="flex flex-col gap-6 p-10">
            <header className="flex items-center justify-between">
                <h1 className="text-headline font-bold text-text-primary">{t("title")}</h1>
            </header>
            <section className="rounded-2xl border border-gray-50 bg-gray-0 p-8">
                <Suspense fallback={<ListSkeleton />}>
                    <CurationListSection />
                </Suspense>
            </section>
        </div>
    );
}