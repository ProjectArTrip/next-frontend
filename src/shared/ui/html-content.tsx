"use client";

import DOMPurify from "dompurify";
import { cn } from "@/shared/lib/cn";

const toSafeMarkup = (html: string) => ({
    __html: DOMPurify.isSupported ? DOMPurify.sanitize(html, { USE_PROFILES: { html: true } }) : "",
});

interface HtmlContentProps {
    html: string;
    className?: string;
}

export function HtmlContent({ html, className }: HtmlContentProps) {
    return <div className={cn("html-content", className)} dangerouslySetInnerHTML={toSafeMarkup(html)} />;
}