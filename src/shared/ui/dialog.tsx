"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import {X} from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/lib/cn";

import type { ComponentProps, ReactNode } from "react";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

export function DialogContent({
    className,
    children,
    ...props
}: ComponentProps<typeof DialogPrimitive.Content> & { children: ReactNode }) {
    const t = useTranslations("common");

    return (
        <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay 
            className="fixed inset-0 z-50 bg-black/40 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
            />
            <DialogPrimitive.Content
            className={cn(
                "fixed left-1/2 top-1/2 z-50 grid w-full max-w-md -translate-x-1/2 -translate-y-1/2 gap-4 rounded-2xl border border-gray-50 bg-gray-0 p-6 shadow-lg",
                className,
            )}
            onEscapeKeyDown={(event) => {
                // 창 안의 달력이 열려 있으면 Escape는 달력만 닫는다
                const popover = document.querySelector<HTMLElement>(":popover-open");
                if (!popover) return;
                event.preventDefault();
                popover.hidePopover();
            }}
            {...props}
            >
                {children}
                <DialogPrimitive.Close
                aria-label={t("close")}
                className="absolute right-4 top-4 rounded-full p-1 text-text-secondary hover:bg-gray-50"
                >
                    <X className="h-4 w-4"/>

                </DialogPrimitive.Close>

            </DialogPrimitive.Content>

        </DialogPrimitive.Portal>
    )
}

export function DialogHeader({className, ...props}: ComponentProps<"div">) {
    return (
        <div 
        className={cn("flex flex-col gap-2", className)}
        {...props}
        />
    );
}

export function DialogTitle({
    className,
    ...props
}: ComponentProps<typeof DialogPrimitive.Title>) {
    return (
        <DialogPrimitive.Title
        className={cn("text-headline-04 font-bold text-text-primary", className)}
        {...props}
        />
    )
}

export function DialogDescription({
    className,
    ...props
}: ComponentProps<typeof DialogPrimitive.Description>) {
    return (
        <DialogPrimitive.Description
        className={cn("text-body-01-regular text-text-secondary", className)}
        {...props}
        />
    )
}

export function DialogFooter({ className, ...props}: ComponentProps<"div">) {
    return (
        <div 
        className={cn("flex justify-end gap-2", className)}
        {...props}
        />
    )
}