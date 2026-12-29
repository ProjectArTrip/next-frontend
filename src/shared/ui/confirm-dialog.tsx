import { useEffect } from "react";
import { useTranslations } from "next-intl";

interface ConfirmDialogProps {
    open: boolean;
    title: string;
    description?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    confirmVariant?: "primary" | "danger";
    onConfirm: () => void;
    onCancel: () => void;
}

const CONFIRM_BUTTON_CLASS = {
    primary: "bg-text-primary text-white hover:opacity-90",
    danger: "bg-red-500 text-white hover:bg-red-600",
} as const;

export function ConfirmDialog({
    open,
    title,
    description,
    confirmLabel,
    cancelLabel,
    confirmVariant = "primary",
    onConfirm,
    onCancel,
}: ConfirmDialogProps) {
    const t = useTranslations("common");

    useEffect(() => {
        if (!open) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onCancel();
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [open, onCancel]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
            onClick={onCancel}
            role="dialog"
            aria-modal="true"
        >
            <div
                className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
                onClick={(event) => event.stopPropagation()}
            >
                <h2 className="text-title-01-bold font-bold text-text-primary">
                    {title}
                </h2>
                {description && (
                    <p className="mt-2 text-body-02-regular text-text-secondary">
                        {description}
                    </p>
                )}
                <div className="mt-6 flex justify-end gap-2">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-md border-gray-200 px-4 py-2 text-body-02-regular text-text-primary hover:bg-gray-05"
                    >
                        {cancelLabel ?? t("cancel")}
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        className={`rounded-md px-4 py-2 text-body-02-regular ${CONFIRM_BUTTON_CLASS[confirmVariant]}`}
                    >
                        {confirmLabel ?? t("confirm")}
                    </button>
                </div>
            </div>
        </div>
    );
}