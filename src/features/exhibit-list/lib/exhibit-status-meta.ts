import type { ExhibitStatus } from "@/entities/exhibit/model/types";

export const EXHIBIT_STATUS_CLASS: Record<ExhibitStatus, string> = {
    UPCOMING: "bg-sub-blue-light text-sub-blue",
    ONGOING: "bg-primary-50 text-primary-500",
    ENDING_SOON: "bg-sub-orange-light text-sub-orange",
    FINISHED: "bg-gray-100 text-text-tertiary",
};
