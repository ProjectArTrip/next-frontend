import type { ExhibitStatus } from "@/entities/exhibit/model/types";
import type { MultiOption } from "@/shared/ui/multi-filter-dropdown";

export const STATUS_OPTIONS: MultiOption<ExhibitStatus>[] = [
    { value: "UPCOMING", label: "예정" },
    { value: "ONGOING", label: "진행 중" },
    { value: "ENDING_SOON", label: "마감 임박" },
    { value: "FINISHED", label: "종료" },
];