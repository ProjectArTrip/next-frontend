import type { ExhibitStatus } from "@/entities/exhibit/model/types";

interface StatusMeta {
    label: string;
    className: string;
}

export const EXHIBIT_STATUS_META: Record<ExhibitStatus, StatusMeta> = {
    UPCOMING: {
        label: "전시 예정",
        className: "bg-sub-blue-light text-sub-blue",
    },

    ONGOING: {
        label: "전시 중",
        className: "bg-primary-50 text-primary-500",
    },

    ENDING_SOON: {
        label: "마감 임박",
        className: "bg-sub-orange-light text-sub-orange",
    },

    FINISHED: {
        label: "전시 종료",
        className: "bg-gray-100 text-text-tertiary",
    }

}

