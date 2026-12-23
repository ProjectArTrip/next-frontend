import { ExhibitEditor } from "@/widgets/exhibit-editor/ui/exhibit-editor";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { toSafeAdminPath } from "@/shared/lib/safe-url";

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations("page.exhibitEdit");
    return { title: t("title"), description: t("description") };
}

interface PageProps {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ returnUrl?: string | string[] }>;
}

export default async function AdminExhibitEditPage({ params, searchParams }: PageProps) {
    const { id } = await params;
    const { returnUrl } = await searchParams;
    const exhibitId = Number(id);

    if (!Number.isInteger(exhibitId) || exhibitId <= 0) {
        notFound();
    }
    return (
        <div className="p-10">
            <section className="rounded-2xl border border-gray-50 bg-gray-0 p-8">
                <ExhibitEditor exhibitId={exhibitId} returnUrl={toSafeAdminPath(returnUrl) ?? "/admin/exhibits"} />
            </section>
        </div>
    )
}