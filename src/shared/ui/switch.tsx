import type { ComponentProps } from "react";

type SwitchProps = Omit<ComponentProps<"input">, "type" | "role" | "className">;

export function Switch(props: SwitchProps) {
    return (
        <span className="relative inline-flex h-6 w-11 shrink-0">
            {/* 투명한 체크박스를 위에 덮어 클릭, 키보드, 폼 등록을 브라우저 기본 동작에 맡긴다 */}
            <input
                type="checkbox"
                role="switch"
                className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0 aria-disabled:cursor-not-allowed"
                {...props}
            />
            <span
                aria-hidden
                className="relative h-6 w-11 rounded-full bg-gray-200 transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform after:content-[''] peer-checked:bg-primary-300 peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-primary-300 peer-focus-visible:ring-offset-2 peer-aria-disabled:opacity-60"
            />
        </span>
    );
}
