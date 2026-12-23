"use client";

import { useId, type ReactNode } from "react";
import { Slot } from "@radix-ui/react-slot";

interface FormFieldProps {
    label: string;
    required?: boolean;
    error?: string;
    /** 입력 요소가 여럿이거나 다른 요소로 감싸여 있으면 켠다. 끄면 자식 하나에 id와 오류 연결을 넘긴다 */
    group?: boolean;
    children: ReactNode;
}

const LABEL_CLASS = "text-body-02-regular text-text-primary";

export function FormField({ label, required, error, group = false, children }: FormFieldProps) {
    const id = useId();
    const labelId = `${id}-label`;
    const errorId = `${id}-error`;
    const describedBy = error ? errorId : undefined;

    const labelContent = (
        <>
            {label}
            {required && <span className="text-red-500"> *</span>}
        </>
    );

    return (
        <div className="flex flex-col gap-1">
            {group ? (
                <>
                    <span id={labelId} className={LABEL_CLASS}>
                        {labelContent}
                    </span>
                    <div role="group" aria-labelledby={labelId} aria-describedby={describedBy}>
                        {children}
                    </div>
                </>
            ) : (
                <>
                    <label id={labelId} htmlFor={id} className={LABEL_CLASS}>
                        {labelContent}
                    </label>
                    <Slot
                        id={id}
                        aria-labelledby={labelId}
                        aria-describedby={describedBy}
                        aria-invalid={error ? true : undefined}
                    >
                        {children}
                    </Slot>
                </>
            )}
            {error && (
                <p id={errorId} className="text-body-03-regular text-red-500">
                    {error}
                </p>
            )}
        </div>
    );
}
