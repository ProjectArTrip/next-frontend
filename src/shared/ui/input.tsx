import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

type InputProps = ComponentProps<"input">;

export function Input({ className, type = "text", ...props }: InputProps) {
    return (
        <input 
        type={type}
        className={cn(
            "flex h-12 w-full rounded-lg border border-gray-100 bg-gray-0 px-4 text-body-01-regular text-text-primary placeholder:text-text-tertiary transition-colors",
            "focus-visible:outline-none focus-visible:border-primary-300 focus-visible:ring-2 focus-visible:ring-primary-300/30",
            "disabled:cursor-not-allowed disabled:opacity-50",
            className,
        )}
        {...props}
        />
    )
}