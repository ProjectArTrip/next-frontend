"use client";

import type { ReactNode } from "react";

interface FormFieldProps {
    label: string;
    required?: boolean;
    error?: string;
    children: ReactNode;
}

export function FormField({ label, required, error, children }: FormFieldProps) {
    return (
        <div className="flex flex-col gap-1">
            <label className="text-body-02-regular text-text-primary">
                {label}
                {required && <span className="text-red-500"> *</span>}
            </label>
            {children}
            {error && <p className="text-body-03-regular text-red-500">{error}</p>}
        </div>
    );
}