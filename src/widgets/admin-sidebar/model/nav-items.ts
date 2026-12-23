import {
    SquarePen,
    LayoutGrid,
    UserCheck,
    MessageSquare,
    Bell,
    UserCog,
    Image,
    type LucideIcon,
} from "lucide-react";
import type messages from "@/shared/i18n/messages/ko.json";
import type { Route } from "next";

export type NavLabelKey = keyof typeof messages.nav;

export interface NavItem {
    labelKey: NavLabelKey;
    href: Route;
    icon: LucideIcon;
}

export const ADMIN_NAV_ITEMS: NavItem[] = [
    { labelKey: "exhibits", href: "/admin/exhibits", icon: SquarePen },
    { labelKey: "curations", href: "/admin/curations", icon: LayoutGrid },
    { labelKey: "artistRequests", href: "/admin/artist-requests", icon: UserCheck },
    { labelKey: "reviews", href: "/admin/reviews", icon: MessageSquare },
    { labelKey: "exhibitReports", href: "/admin/exhibit-reports", icon: UserCog },
    { labelKey: "notices", href: "/admin/notices", icon: Bell },
    { labelKey: "banners", href: "/admin/banners", icon: Image },
];