import { cva, type VariantProps } from 'class-variance-authority';
import { Slot} from '@radix-ui/react-slot';
import type { ComponentProps } from 'react';
import { cn } from '@/shared/lib/cn';

const buttonVariants = cva(
        "inline-flex items-center justify-center gap-2 rounded-button font-bold transition-colors disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-2",
        {
            variants: {
                variant: {
                    primary:
                    "bg-button-dark text-text-white hover:bg-gray-900",
                    outline:
                    "border border-gray-100 bg-gray-0 text-text-primary hover:bg-gray-50",
                },
                size: {
                    default : "h-12 px-6 text-body-01-bold",
                    sm: "h-9 px-3 text-body-02-bold",
                },
            },
            defaultVariants: {
            variant: "primary",
            size: "default",
        },
    }
);

type ButtonProps = ComponentProps<'button'> &
    VariantProps<typeof buttonVariants> & {
        asChild?: boolean;
    };
    
export const Button = ({ className, variant, size, asChild = false, ...props }: ButtonProps) => { const Comp = asChild ? Slot : 'button';
    return (
        <Comp 
        className={cn(buttonVariants({ variant, size}), className)}
        {...props}
        />
    );
}

/*
한 섹션씩 해부

  Imports

  import { cva, type VariantProps } from "class-variance-authority";
  import { Slot } from "@radix-ui/react-slot";
  import type { ComponentProps } from "react";
  import { cn } from "@/shared/lib/cn";
  - cva: 함수 (런타임)
  - VariantProps: 타입 (cva 결과에서 prop 타입을 추출). type import 사용
  - Slot: radix 컴포넌트 — asChild 패턴 구현용 (아래 7번에서 설명)
  - ComponentProps<"button">: HTML <button>의 모든 prop 타입 (onClick, type, disabled, children, ...)
  - cn: STEP 1에서 만든 클래스 머지 헬퍼. @/는 src/를 가리킴 (tsconfig.json의 path alias)

  cva 1번째 인자 — Base classes

  "inline-flex items-center justify-center gap-2 rounded-lg font-bold ..."
  모든 variant에 항상 적용되는 클래스. 분해하면:

  ┌────────────────────────────────────────────────────────────────────────────────────────────────────────────┬───────────────────────────────────────────────┐
  │                                                   클래스                                                   │                     의미                      │
  ├────────────────────────────────────────────────────────────────────────────────────────────────────────────┼───────────────────────────────────────────────┤
  │ inline-flex items-center justify-center                                                                    │ flex로 중앙 정렬 (children — 텍스트 + 아이콘) │
  ├────────────────────────────────────────────────────────────────────────────────────────────────────────────┼───────────────────────────────────────────────┤
  │ gap-2                                                                                                      │ 아이콘과 텍스트 사이 8px 간격                 │
  ├────────────────────────────────────────────────────────────────────────────────────────────────────────────┼───────────────────────────────────────────────┤
  │ rounded-lg                                                                                                 │ 둥근 모서리                                   │
  ├────────────────────────────────────────────────────────────────────────────────────────────────────────────┼───────────────────────────────────────────────┤
  │ font-bold                                                                                                  │ 글자 굵게                                     │
  ├────────────────────────────────────────────────────────────────────────────────────────────────────────────┼───────────────────────────────────────────────┤
  │ transition-colors                                                                                          │ 색 변할 때 부드럽게                           │
  ├────────────────────────────────────────────────────────────────────────────────────────────────────────────┼───────────────────────────────────────────────┤
  │ disabled:pointer-events-none disabled:opacity-50                                                           │ 비활성화 시 클릭 막고 흐리게                  │
  ├────────────────────────────────────────────────────────────────────────────────────────────────────────────┼───────────────────────────────────────────────┤
  │ focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-2 │ 키보드 포커스 시 보라색 링 표시 (접근성!)     │
  └────────────────────────────────────────────────────────────────────────────────────────────────────────────┴───────────────────────────────────────────────┘

  ▎ 접근성 포인트: focus-visible은 키보드로 탭했을 때만 링이 나타납니다. 마우스 클릭으로는 안 나옴 (사용자 경험 ↑).

  cva 2번째 인자 — variants 정의

  {
    variants: {
      variant: { primary: "...", outline: "..." },
      size:    { default: "...", sm: "..." },
    },
    defaultVariants: { variant: "primary", size: "default" },
  }
  - variants: 카테고리별로 mutually exclusive 옵션 집합
  - 각 옵션의 클래스가 base classes 위에 덧붙음
  - defaultVariants: prop 안 주면 자동 적용

  각 variant 설명:

  ┌─────────┬───────────────────────────────────────────────────────────────────────────────┬──────────────────────────────────────────┐
  │ variant │                                    클래스                                     │               디자인 매칭                │
  ├─────────┼───────────────────────────────────────────────────────────────────────────────┼──────────────────────────────────────────┤
  │ primary │ bg-primary-300 text-text-white hover:bg-primary-200                           │ login.png의 "로그인" 버튼 (보라 채움)    │
  ├─────────┼───────────────────────────────────────────────────────────────────────────────┼──────────────────────────────────────────┤
  │ outline │ border border-primary-300 bg-gray-0 text-text-primary hover:bg-primary-100/30 │ "애플로/구글로 회원가입" 버튼 (테두리만) │
  └─────────┴───────────────────────────────────────────────────────────────────────────────┴──────────────────────────────────────────┘

  ▎ bg-primary-100/30 의 /30은 30% 투명도 (Tailwind 신문법). hover 시 살짝 보라 비춤.

  Props 타입

  type ButtonProps = ComponentProps<"button"> &
    VariantProps<typeof buttonVariants> & {
      asChild?: boolean;
    };
  세 가지를 &(intersection)로 합침:

  1. ComponentProps<"button">: HTML button의 모든 prop (onClick, type, disabled, children, className, ...)
  2. VariantProps<typeof buttonVariants>: { variant?: "primary"|"outline"; size?: "default"|"sm" } — cva가 자동 추론
  3. { asChild?: boolean }: 우리가 추가한 prop (Slot 패턴용)

  ▎ TypeScript 비유: 백엔드 DTO에서 부모 클래스 + 인터페이스 여러 개 implement 하는 것과 비슷.

  컴포넌트 본체

  export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
  - { className, variant, size, asChild = false, ...props }: 구조 분해 + asChild 기본값 false
  - ...props: 나머지(onClick, type, children 등)를 한 번에 모아서 그대로 내려줌
  - cn(buttonVariants({ variant, size }), className):
    a. cva가 variant 기반 클래스 문자열 생성
    b. 외부에서 받은 className 덮어쓰기 (cn이 충돌 해결)

  export { buttonVariants }

  다른 곳에서 "버튼은 아닌데 버튼처럼 보이고 싶은 요소"가 있을 때 같은 스타일 재사용 가능. 예) <a className={buttonVariants({ variant: "outline" })}>...</a>

  ---
사용 예시 (미리보기)

  // login.png 그대로
  <Button>로그인</Button>                        // primary + default (자동)
  <Button variant="outline">애플로 회원가입</Button>
  <Button variant="outline">구글로 회원가입</Button>

  // 작은 버튼
  <Button size="sm">중복확인</Button>

  // 클릭 핸들러
  <Button onClick={() => console.log("hi")}>로그인</Button>

  // 비활성화 (자동으로 opacity-50 + 클릭 무시)
  <Button disabled>로그인</Button>

  // 외부에서 클래스 덮어쓰기
  <Button className="w-full">로그인</Button>     // 가로 100%로 만들고 싶을 때

  ---
  보너스 — asChild 패턴은 뭐 하는 거?

  가끔 "버튼 스타일은 그대로 쓰고 싶은데, <button> 태그가 아니라 <a> 태그(링크)로 렌더하고 싶을 때"가 있습니다.

  안 좋은 방법: Button 컴포넌트 안에 if(href) <a> else <button> 분기
  Slot 패턴: 자식 요소에 클래스/이벤트만 합쳐서 그대로 렌더

  <Button asChild>
    <a href="/admin/login">로그인 페이지로</a>
  </Button>
  // 실제 렌더: <a href="/admin/login" class="bg-primary-300 ...">로그인 페이지로</a>

  지금 당장 안 쓸 수도 있지만, 한 줄로 가능해서 미리 넣어둡니다. 이해 안 가도 통과 OK — 나중에 실제 쓸 때 다시 짚겠습니다.
*/