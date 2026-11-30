import { Suspense } from "react";
import type { Metadata } from "next";
import { ReviewListSection } from "@/features/review-list/ui/review-list-section";

export const metadata: Metadata = {
    title: "전시 리뷰 관리",
    description: "ARTTRIP 관리자 페이지 - 전시 리뷰 관리",
};

export default function AdminReviewsPage() {
    return (
        <div className="flex flex-col gap-6 p-10">
            <header className="flex items-center justify-between">
                <h1 className="text-headline font-bold text-text-primary">전시 리뷰 관리</h1>
            </header>
            <section className="rounded-2xl border border-gray-50 bg-gray-0 p-8">
                <Suspense fallback={<ReviewListSkeleton />}>
                    <ReviewListSection />
                </Suspense>
            </section>
        </div>
    );
}

function ReviewListSkeleton() {
    return (
        <div className="flex flex-col gap-3">
            {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-12 animate-pulse bg-gray-50" />
            ))}
        </div>
    );
}