import { Suspense } from "react";
import { ExhibitCreateSection } from "@/features/exhibit-create/ui/exhibit-create-section";
import { DetailSkeleton } from "@/shared/ui/skeleton";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations("page.exhibitCreate");
    return { title: t("title"), description: t("description") };
}

export default function AdminExhibitCreatePage() {
    return (
        <div className="p-10">
            <section className="rounded-2xl border border-gray-50 bg-gray-0 p-8">
                <Suspense fallback={<DetailSkeleton />}>
                    <ExhibitCreateSection />
                </Suspense>
            </section>
        </div>
    );
}