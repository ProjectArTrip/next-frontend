"use client";

import type { Route } from "next";
import { useDeleteExhibit } from "@/features/exhibit-delete/model/use-delete-exhibit";
import { ExhibitEditSection } from "@/features/exhibit-edit/ui/exhibit-edit-section";

interface ExhibitEditorProps {
    exhibitId: number;
    returnUrl: Route;
}

export function ExhibitEditor({ exhibitId, returnUrl }: ExhibitEditorProps) {
    const { mutate, isPending } = useDeleteExhibit();

    return (
        <ExhibitEditSection
            exhibitId={exhibitId}
            returnUrl={returnUrl}
            isDeleting={isPending}
            onDelete={(onSuccess) => mutate(exhibitId, { onSuccess })}
        />
    );
}
