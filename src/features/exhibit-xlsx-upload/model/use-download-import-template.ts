import { useMutation } from "@tanstack/react-query";
import { downloadExhibitImportTemplate } from "@/entities/exhibit/api/download-exhibit-import-template";

export function useDownloadImportTemplate() {
    return useMutation({
        mutationFn: () => downloadExhibitImportTemplate(),
    });
}