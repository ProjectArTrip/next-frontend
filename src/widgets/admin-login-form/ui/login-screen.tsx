import { useTranslations } from "next-intl";
import { SocialLoginButton } from "@/features/auth-login/ui/social-login-button";
import type { SignInErrorCode } from "@/features/auth-login/lib/sign-in-error";
import { SessionRestoreGate } from "@/features/auth-login/ui/session-restore-gate";

interface LoginScreenProps {
    signInError?: SignInErrorCode;
}

export function LoginScreen({ signInError }: LoginScreenProps) {
    const t = useTranslations("auth.signInError");

    return (
        <main className="flex min-h-screen items-center justify-center bg-sub-light-gray px-4">
            <div className="flex w-full max-w-[480px] flex-col items-center gap-10">
                <Logo />

                <section className="flex w-full flex-col gap-4 rounded-2xl border border-primary-300 bg-gray-0 p-8">
                    {signInError && (
                        <p role="alert" className="text-body-02-regular text-red-500">
                            {t(signInError)}
                        </p>
                    )}
                    <SessionRestoreGate>
                        <SocialLoginButton provider="google" />
                        <SocialLoginButton provider="apple" />
                        <SocialLoginButton provider="kakao" />
                    </SessionRestoreGate>
                </section>
            </div>
        </main>
    );
}

function Logo() {
    return (
        <h1 className="text-5xl font-bold tracking-tight text-text-primary">
            Art<span className="text-primary-300">T</span>rip
        </h1>
    );
}