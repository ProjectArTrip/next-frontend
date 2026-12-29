import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

type InputProps = ComponentProps<"input">;

export function Input({ className, type = "text", ...props }: InputProps) {
    return (
        <input 
        type={type}
        className={cn(
            "flex h-12 w-full field-surface px-4 text-body-01-regular text-text-primary placeholder:text-text-tertiary",
            "disabled:cursor-not-allowed disabled:opacity-50",
            className,
        )}
        {...props}
        />
    )
}