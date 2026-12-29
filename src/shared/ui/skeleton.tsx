"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/lib/cn";

interface SkeletonProps {
    className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
    return <div className={cn("animate-pulse rounded-md bg-gray-50 motion-reduce:animate-none", className)} />;
}

interface ListSkeletonProps {
    rows?: number;
    className?: string;
}

export function ListSkeleton({ rows = 5, className }: ListSkeletonProps) {
    return (
        <LoadingStatus className={cn("flex flex-col gap-3", className)}>
            {Array.from({ length: rows }).map((_, i) => (
                <Skeleton key={i} className="h-12" />
            ))}
        </LoadingStatus>
    );
}

export function DetailSkeleton() {
    return (
        <LoadingStatus className="flex flex-col gap-6">
            {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex flex-col gap-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-10" />
                </div>
            ))}
        </LoadingStatus>
    );
}

function LoadingStatus({ className, children }: { className: string; children: ReactNode }) {
    const t = useTranslations("common");
    const [announced, setAnnounced] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setAnnounced(true));
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className={className}>
            <span role="status" className="sr-only">
                {announced && t("loading")}
            </span>
            {children}
        </div>
    );
}
