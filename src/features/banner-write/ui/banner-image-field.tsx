"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ImageUp } from "lucide-react";
import { BANNER_IMAGE_TYPES } from "@/features/banner-write/model/banner-form-schema";
import { Button } from "@/shared/ui/button";

interface BannerImageFieldProps {
    currentImageUrl: string | null;
    onChange: (file: File) => void;
}

export function BannerImageField({ currentImageUrl, onChange }: BannerImageFieldProps) {
    const t = useTranslations("banner.form");
    const [picked, setPicked] = useState<{ url: string; name: string } | null>(null);

    useEffect(() => {
        if (!picked) return;
        return () => URL.revokeObjectURL(picked.url);
    }, [picked]);

    const imageUrl = picked?.url ?? currentImageUrl;

    return (
        <div className="flex flex-col items-center gap-3 rounded-lg border-2 border-dashed border-gray-200 bg-white px-6 py-6 text-center">
            {imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    src={imageUrl}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="max-h-48 max-w-full rounded-md object-contain"
                />
            )}
            <Button asChild variant="outline" size="sm">
                <label className="relative cursor-pointer has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary-300">
                    <ImageUp className="h-4 w-4" />
                    {t("imageSelect")}
                    <input
                        type="file"
                        accept={BANNER_IMAGE_TYPES.join(",")}
                        onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            setPicked({ url: URL.createObjectURL(file), name: file.name });
                            onChange(file);
                        }}
                        className="sr-only"
                    />
                </label>
            </Button>
            {picked && (
                <p className="max-w-full truncate text-body-02-regular text-text-primary">{picked.name}</p>
            )}
            {currentImageUrl && (
                <p className="text-body-03-regular text-text-secondary">{t("imageEditHint")}</p>
            )}
        </div>
    );
}