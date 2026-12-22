import { ExhibitDetailSection } from "@/features/exhibit-detail/ui/exhibit-detail-section";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations("page.exhibitDetail");
    return { title: t("title"), description: t("description") };
}

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function AdminExhibitDetailPage({ params }: PageProps) {
    const { id } = await params;
    const exhibitId = Number(id);

    if (!Number.isInteger(exhibitId) || exhibitId <= 0) {
        notFound();
    }

    return (
        <div className="p-10">
            <section className="rounded-2xl border border-gray-50 bg-gray-0 p-8">
                <ExhibitDetailSection exhibitId={exhibitId} />
            </section>
        </div>
    );
}