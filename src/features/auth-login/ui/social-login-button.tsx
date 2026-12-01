"use client"

import { useTranslations } from "next-intl";
import { Button } from "@/shared/ui/button";
import { getOAuthStartUrl, type SocialProvider } from "@/shared/config/auth";

interface SocialLoginButtonProps {
    provider: SocialProvider;
}

export const SocialLoginButton: React.FC<SocialLoginButtonProps> = ({ provider } : SocialLoginButtonProps) => {
    const t = useTranslations("auth.socialProvider");

    const handleClick = () => {
        window.location.href = getOAuthStartUrl(provider);
    }

    return (
        <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={handleClick}>
            {t(provider)}
        </Button>
    );
}