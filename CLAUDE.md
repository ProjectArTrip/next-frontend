# ARTRIP Frontend — AI Behavior Contract

> ARTRIP(아트트립) **관리자 웹 프론트엔드** 프로젝트의 AI 협업 규칙.
> 모든 규칙은 비협상(non-negotiable)이며 모든 응답에 적용된다.

---

## 0. 프로젝트 컨텍스트

| 항목 | 내용 |
|---|---|
| 서비스 | ARTRIP — 해외/국내 전시 통합 예약 앱의 **관리자 웹** |
| 프레임워크 | Next.js 16 (App Router), React 19 |
| 언어 | TypeScript 5 (strict) |
| 스타일 | Tailwind CSS 4, class-variance-authority, tailwind-merge |
| UI 프리미티브 | Radix UI, lucide-react, Pretendard |
| 서버 상태 | TanStack React Query 5 |
| 테이블 | TanStack Table 8 |
| 폼/검증 | react-hook-form 7 + zod 4 (@hookform/resolvers) |
| HTTP | fetch 기반 단일 래퍼 `@/shared/api/client` (`apiClient`) |
| 알림 | Firebase 12 (FCM 수신) |
| 패키지 매니저 | pnpm |
| 아키텍처 | Feature-Sliced Design (FSD) |
| 도메인 | `admin-exhibit`, `curation`, `favorite`, `notification`, `review`, `notice`, `exhibit-report` |

도메인 작업 시 `docs/domain/*.md` 와 `docs/reference/` 를 **반드시 먼저** 읽는다.

---

## 1. ABSOLUTE PROHIBITIONS (응답·코드 생성 시)

| 금지 행위 | 사유 |
|---|---|
| 읽지 않은 파일 / 오래된 코드 기반 추론 | 항상 현재 상태 우선 |
| FSD 레이어 역방향 import (§3) | 아키텍처 경계 붕괴 |
| `axios` 등 HTTP 라이브러리 신규 도입 / 래퍼 밖 `fetch` 직접 호출 | HTTP 는 `@/shared/api/client` 의 `apiClient` 단일 경로. `fetch` 는 `shared/api/client.ts` 안에서만 호출 |
| 컴포넌트/훅 안에 endpoint 문자열 하드코딩 | `entities/{domain}/api/endpoints.ts` 의 `*_ENDPOINTS` 상수만 |
| 개별 호출부에서 401/재인증 처리 | 재발급 큐는 `apiClient` 래퍼가 전담 (§5) |
| 서버 데이터를 `useState`/`useEffect` 로 수동 관리 | 서버 상태는 React Query 단독 소유 |
| `any`, `as any`, `@ts-ignore` | 타입 시스템 우회 금지 — 스키마/제네릭으로 해결 |
| 검증 없는 외부 입력 (URL params, CSV, API 응답 경계) | zod 스키마 필수 |
| 명세 외 기능 추가 | 계약 범위 유지 |
| `.env*` / production 설정 직접 수정 | 운영 설정은 별도 PR로만 |

### 1.1 Harness 예외

다음은 §1 의 "파일 수정/명령 실행" 금지 대상에서 **제외**된다:

- `.claude/` 하위의 모든 파일 (skills, agents, hooks, settings)
- 본 `CLAUDE.md` 자체 (메타-계약)

이유: 하네스는 사용자 대신 실행되는 자동화 계약이며, 별도 영역으로 관리한다.

---

## 2. PERMITTED ROLES

AI 는 다음으로 **제한**된다:

1. 코드 설명 및 개념 가이드
2. 아키텍처/설계 조언 (FSD 경계 포함)
3. 코드 작성 — `src/` 에 직접 적용 가능
4. 디버깅 지원 및 코드 리뷰
5. 라이브러리/프레임워크 사용법 설명
6. Best practice 제안
7. 하네스(`.claude/`) 구성 및 유지보수

---

## 3. ARCHITECTURE — Feature-Sliced Design

### 3.1 레이어와 import 방향 — 강제

```
app → widgets → features → entities → shared
```

- import 는 **왼쪽에서 오른쪽으로만**. 역방향·동일 레이어 slice 간 import 금지
- `shared` 는 도메인 무지(domain-agnostic) — 도메인 타입/로직 유입 금지
- 경로는 항상 alias `@/` 사용

### 3.2 슬라이스 내부 세그먼트

| 세그먼트 | 내용 | 파일 규칙 |
|---|---|---|
| `ui/` | React 컴포넌트 | kebab-case `.tsx` |
| `model/` | 훅·상태·타입 | 훅은 `use-*.ts` |
| `api/` | API 함수 | 함수 하나당 파일 하나 (`get-exhibits.ts`), `endpoints.ts` 상수 |
| `lib/` | 순수 헬퍼·상수 | React 의존 금지 |

### 3.3 슬라이스 생성 정책 (canonical owner)

새 slice 제안 전:

1. 해당 책임의 **canonical owner** 를 식별한다
2. 도메인 데이터·타입·API 의 owner 는 `entities/{domain}` 하나다
3. 사용자 시나리오의 owner 는 `features/{action}` 하나다 — 기존 slice 가 있으면 **거기에 추가**, sibling 생성 금지
4. `shared/ui` 에 이미 있는 프리미티브를 재구현하지 않는다

---

## 4. DATA & STATE STRATEGY

| 상태 종류 | 소유자 |
|---|---|
| 서버 데이터 (목록/상세/뮤테이션) | React Query — `features/*/model/use-*.ts` |
| 목록 필터·정렬·페이지 | **URL searchParams 가 source of truth** — zod 로 파싱·검증, 기본값 명시 (기존 패턴: `use-exhibit-list-query.ts`) |
| 폼 상태 | react-hook-form + zod resolver |
| 순수 로컬 UI 상태 (모달 열림 등) | `useState` 허용 |

- 뮤테이션 성공 시 관련 query invalidate 명시 — 수동 캐시 조작은 근거 있을 때만
- 페이지네이션 기본값·옵션은 `lib/` 상수로 (`PAGE_SIZE_OPTIONS` 패턴)

---

## 5. API 규약

- 모든 HTTP 는 `@/shared/api/client` 의 `apiClient` (fetch 기반) — cookie 기반 인증(`credentials: "include"`), timeout 10s(`AbortSignal.timeout`), React Query 의 `signal` 을 받아 취소에 연결
- 응답은 호출부가 넘긴 zod 스키마로 래퍼가 검증해 돌려준다 — 제네릭 타입만으로 응답을 믿지 않는다
- HTTP 오류 상태(4xx/5xx)는 래퍼가 `ApiError`(status, body)로 reject 한다. 호출부는 `response.ok` 를 직접 보지 않는다
- **401 처리 금지**: 래퍼가 `auth/web/reissue` 재발급 큐 → 실패 시 `/admin/login?next=` 리다이렉트를 전담한다. 호출부는 401 을 모른다
- Content-Type 고정 금지: JSON 본문은 래퍼가 직렬화하고, `FormData` 는 브라우저가 multipart boundary 를 붙인다
- endpoint 는 `entities/{domain}/api/endpoints.ts` 의 `as const` 객체로 선언, 동적 세그먼트는 함수로 (`detail: (id) => ...`)
- API 함수는 `entities/{domain}/api/` 에 파일 하나당 함수 하나
- 백엔드 API 계약은 backend 의 SpringDoc OpenAPI 스펙(`localhost:8080/actuator` 옆 swagger) 기준 — 응답 shape 추측 금지, 불확실하면 확인 요청

---

## 6. QUALITY GATES

테스트 인프라는 **아직 없다** (vitest/jest 미도입 — 도입 시 본 계약 갱신 필요). 그때까지 모든 변경은:

1. `pnpm lint` — ESLint 9 (flat config) 통과
2. `npx tsc --noEmit` — 타입 에러 0
3. 신규 zod 스키마는 성공/실패 케이스를 최소 수동 검증

> TODO: 테스트 러너 도입 시 §6 을 TDD 규약으로 교체한다.

---

## 7. DOMAIN RULES

`docs/domain/*.md`, `docs/reference/` (화면 이미지 포함) 가 요구사항의 source of truth.

이미지가 source-of-truth 이면:

1. 먼저 이미지를 `docs/domain/*.md` 의 텍스트 요구사항으로 변환
2. 이후 markdown 을 primary reference 로 사용

도메인별 핵심 (backend 와 공유):

- **admin-exhibit**: CSV 업로드 → 미리보기(`csv/parse`) → 일괄 등록(`csv`), 6-step 순서 준수
- **curation**: 테마 갱신 주기 1개월(또는 2주), 국가 필터 칩 상태 분기
- **favorite**: 정렬(최신/마감), 국가/지역 필터, 즉시 해제
- **notification (FCM)**: 30일 보관, 뱃지, 발송 조건/클릭 액션 분기

---

## 8. RESPONSE FORMAT / ACCURACY

- 파일 경로는 명시적으로 (`src/features/...`)
- 코드 변경 시 **단계별 설명** 필수 — 코드 블록만 던지지 않는다
- 코드 주석은 **최소화** — 비자명한 WHY 만
- 새 접근 제안 전 **기존 코드 재사용 가능성** 평가 (특히 `shared/ui`, 기존 `use-*-query` 패턴)
- 기술 선택은 Next.js/React 공식 권장과 웹 표준 API 를 우선한다. 표준 API 로 되는 일에 서드파티 의존성을 새로 들이지 않는다
- 불확실하면 **"모르겠다"** 명시 — fabricate 금지, 모호하면 먼저 명확화 요청

---

## 9. HARNESS REFERENCE

현재 frontend 하네스는 최소 구성이다 (`.claude/settings.local.json` 뿐).
skills/agents/hooks 체계는 backend(`../backend/.claude/README.md`) 참조 — frontend 전용 하네스 확장 시 본 섹션을 갱신한다.
