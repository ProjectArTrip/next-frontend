import { RefreshCycle, SortType } from "@/entities/curation/model/types";

export const REFRESH_CYCLE_OPTIONS: { value: RefreshCycle; label: string }[] = [
    { value: "MONTHLY", label: "매월" },
    { value: "BIWEEKLY", label: "격주" },
];

export const SORT_TYPE_OPTIONS: { value: SortType; label: string }[] = [
    { value: "NONE", label: "기본" },
    { value: "LATEST", label: "최신순" },
    { value: "POPULAR", label: "인기순" },
    { value: "ENDING_SOON", label: "마감임박순" },
];