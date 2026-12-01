"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/lib/cn";
import { useSignOut } from "@/widgets/admin-header/model/use-sign-out";
import { useQuery } from "@tanstack/react-query";
import { myProfileQueryOptions } from "@/entities/admin-user/api/my-profile-query";

export function AdminHeader() {
    const t = useTranslations("header");
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const panelId = useId();
    const { mutate: signOut, isPending, isError } = useSignOut();
    const { data: profile } = useQuery(myProfileQueryOptions);
    const nickname = profile?.nickname ?? "";
    const initial = Array.from(nickname)[0] ?? "";

    useEffect(() => {
        if (!open) return;
        const handleClickOutside = (event: MouseEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [open]);

    return (
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-end border-b border-gray-50 bg-gray-0 px-8">
            <div ref={rootRef} className="relative">
                <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    aria-label={t("accountMenu")}
                    onClick={() => setOpen((prev) => !prev)}
                    className="flex h-11 items-center gap-2 rounded-lg border border-transparent px-1.5 hover:border-gray-100"
                >
                    <span className="flex size-9 items-center justify-center rounded-full bg-primary-300 text-body-02-bold text-text-white">
                        {initial}
                    </span>
                    <ChevronDown className={cn("size-4 text-text-secondary transition-transform", open && "rotate-180")} />
                </button>

                <div
                    id={panelId}
                    hidden={!open}
                    className="absolute right-0 top-full z-30 mt-3 w-72 border border-gray-50 bg-gray-0 py-1 shadow-[0_12px_32px_rgba(17,17,17,0.12)]"
                >
                    <p className="px-6 py-3.5 text-body-01-bold text-text-primary">{nickname}</p>
                    <button
                        type="button"
                        disabled={isPending}
                        onClick={() => signOut()}
                        className="block w-full px-6 py-3.5 text-left text-body-01-regular hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        {t("signOut")}
                    </button>
                    {isError && (
                        <p role="alert" className="px-6 py-2 text-body-02-regular text-red-500">
                            {t("signOutFailed")}
                        </p>
                    )}
                </div>
            </div>
        </header>
    );
}