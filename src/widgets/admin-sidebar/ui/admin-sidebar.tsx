"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/lib/cn";
import { ADMIN_NAV_ITEMS } from "@/widgets/admin-sidebar/model/nav-items";

export function AdminSidebar() {
    const pathname = usePathname();
    const t = useTranslations("nav");

    return (
        <aside className="flex h-screen w-60 flex-col gap-8 border-r border-gray-50 bg-gray-0 px-6 py-8">
            <Link href="/admin/exhibits" className="text-2xl font-bold tracking-tight text-text-primary">
                Art<span className="text-primary-300">T</span>rip
            </Link>

            <nav className="flex flex-col gap-1">
                {ADMIN_NAV_ITEMS.map((item) => {
                    const isActive = pathname.startsWith(item.href);
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-body-01-regular transition-colors",
                                isActive
                                    ? "bg-primary-100/40 text-primary-300 font-bold"
                                    : "text-text-secondary hover:bg-gray-50",
                            )}
                        >
                            <Icon className="h-5 w-5" />
                            <span>{t(item.labelKey)}</span>
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}