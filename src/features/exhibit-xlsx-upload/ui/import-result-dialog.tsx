"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/shared/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/shared/ui/dialog";
import type { ExhibitImportResult } from "@/entities/exhibit/model/types";

interface ImportResultDialogProps {
    result: ExhibitImportResult;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function ImportResultDialog({ result, open, onOpenChange }: ImportResultDialogProps) {
    const t = useTranslations("exhibitImport.result");
    const excludedCount = new Set(result.errors.map((error) => error.row)).size;
    const total = result.createdCount + result.skippedCount + excludedCount;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t("title")}</DialogTitle>
                    <DialogDescription>{t("description", { total })}</DialogDescription>
                </DialogHeader>
                <dl className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1 rounded-button bg-sub-light-gray p-4">
                        <dt className="text-body-02-regular text-text-secondary">{t("created")}</dt>
                        <dd className="text-headline font-bold text-primary-300">
                            {t("count", { count: result.createdCount })}
                        </dd>
                    </div>
                    <div className="flex flex-col gap-1 rounded-button bg-sub-light-gray p-4">
                        <dt className="text-body-02-regular text-text-secondary">{t("skipped")}</dt>
                        <dd className="text-headline font-bold text-text-secondary">
                            {t("count", { count: result.skippedCount })}
                        </dd>
                    </div>
                </dl>
                {excludedCount > 0 && (
                    <p className="text-body-02-regular text-sub-red">{t("excluded", { count: excludedCount })}</p>
                )}
                <DialogFooter>
                    <Button onClick={() => onOpenChange(false)}>{t("confirm")}</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}