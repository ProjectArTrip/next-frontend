import { deleteExhibit } from "@/entities/exhibit/api/delete-exhibit";

export async function bulkDeleteExhibits(exhibitIds: number[]): Promise<void> {
    await Promise.all(exhibitIds.map(deleteExhibit));
}
