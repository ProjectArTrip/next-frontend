import {clsx, type ClassValue} from "clsx";
import {extendTailwindMerge} from "tailwind-merge";

// globals.css 의 --text-* 이름과 같아야 한다. 빠지면 twMerge 가 글자 색 클래스를 지운다
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "headline",
        "title-01-bold",
        "title-01-light",
        "title-02-bold",
        "title-02-light",
        "body-01-bold",
        "body-01-regular",
        "body-01-light",
        "body-02-bold",
        "body-02-regular",
        "body-02-light",
        "body-03-regular",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** 
 * Line 1

  import { clsx, type ClassValue } from "clsx";
  - clsx: 조건부 className 합치는 함수
  - ClassValue: clsx가 받을 수 있는 타입 (문자열/숫자/배열/객체/null/undefined 등 모두 포함)
  - type 키워드: "이건 런타임 값이 아니라 타입만 가져온다"는 명시
    - 안 붙여도 동작하지만, 붙이면 빌드 시 컴파일러가 타입만 제거해서 번들 크기를 줄여줌 (Next.js/TS 권장 패턴)
  - 백엔드 비유: Java의 import + Lombok @SuppressWarnings("unused") 같은 hint를 명시적으로 주는 느낌

  Line 2

  import { twMerge } from "tailwind-merge";
  - twMerge: Tailwind 클래스 충돌 해결 함수
  - 여기는 함수 하나만 가져옴 — 타입 별도 import 불필요

  Line 4

  export function cn(...inputs: ClassValue[]) {
  - export: 다른 파일에서 import { cn } from "@/shared/lib/cn" 으로 쓰게 공개
  - function cn(...): 함수 선언
  - ...inputs: 가변 인자(rest parameter). cn("a", "b", "c")처럼 몇 개든 받을 수 있음
    - 백엔드 비유: Java String... inputs (varargs)와 동일
  - ClassValue[]: 가변 인자라 자동으로 배열로 모아짐 → 그 배열의 원소 타입이 ClassValue라고 명시
  - 사용 예:
  cn("bg-blue-500", isActive && "ring", { "opacity-50": disabled })
  // → inputs는 ["bg-blue-500", false 또는 "ring", { "opacity-50": true/false }]

  Line 5

  return twMerge(clsx(inputs));
  - 안쪽부터 읽어야 함:
    a. clsx(inputs) 먼저 실행 — 배열을 평탄화 + 조건 false 거르고 + 객체에서 truthy 키만 뽑아 → 하나의 공백 구분 문자열로 만듦
  예) "bg-blue-500 ring opacity-50"
    b. 그 문자열을 twMerge에 넘김 — Tailwind 충돌 검사 → 마지막에 온 클래스가 이김
  예) "px-4 px-8" → "px-8"

  → 결국 clsx로 조립 → twMerge로 정리 라는 2단계 파이프라인.

  Line 6

  }
  함수 끝.

  ---
  ⚡ 동작 시뮬레이션

  타이핑 끝나면 이게 어떻게 동작하는지 머릿속에 그려보세요:

  cn("bg-blue-500 px-4", false && "hidden", "bg-red-500") **/ 