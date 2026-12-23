import { ListSkeleton, Skeleton } from "@/shared/ui/skeleton";

export default function AdminLoading() {
    return (
        <div className="flex flex-col gap-6 p-10">
            <Skeleton className="h-9 w-48 bg-gray-100" />
            <section className="rounded-2xl border border-gray-50 bg-gray-0 p-8">
                <ListSkeleton />
            </section>
        </div>
    );
}
