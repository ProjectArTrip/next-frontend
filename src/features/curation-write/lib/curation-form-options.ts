import type { RefreshCycle, SortType } from "@/entities/curation/model/types";

export const REFRESH_CYCLES: readonly RefreshCycle[] = ["MONTHLY", "BIWEEKLY"];

export const SORT_TYPES: readonly SortType[] = ["NONE", "LATEST", "POPULAR", "ENDING_SOON"];
