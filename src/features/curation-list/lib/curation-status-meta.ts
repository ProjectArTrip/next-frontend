interface StatusMeta {
    label: string;
    className: string;
}

export const CURATION_STATUS_META: Record<"ON" | "OFF", StatusMeta> = {
    ON: { label: "ON", className: "bg-green-50 text-green-600" },
    OFF: { label: "OFF", className: "bg-gray-100 text-text-tertiary" },
};
export const curationStatusKey = (active: boolean): "ON" | "OFF" => (active ? "ON" : "OFF");