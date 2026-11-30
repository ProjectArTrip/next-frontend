import type { DropdownOption } from "@/shared/ui/filter-dropdown";

export type ActiveFilter = "on" | "off";

export const ACTIVE_OPTIONS: DropdownOption<ActiveFilter>[] = [
    { value: undefined, label: "전체 상태" },
    { value: "on", label: "노출 ON" },
    { value: "off", label: "노출 OFF" },
];