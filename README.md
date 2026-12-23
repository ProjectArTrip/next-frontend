# ARTRIP Admin Frontend

ARTRIP(아트트립) 관리자 웹이다. 해외/국내 전시를 등록하고, 배너를 관리하고, 아티스트 신청을 심사하는 화면을 관리자에게 제공한다.
백엔드는 FastAPI(`/api/v1`)이고, 이 저장소는 그 API를 호출하는 화면만 담당한다.

## 기술 스택

| 구분 | 사용 |
|---|---|
| 프레임워크 | Next.js 16 (App Router), React 19 |
| 언어 | TypeScript 5 (strict) |
| 서버 상태 | TanStack React Query 5 |
| 테이블 | TanStack Table 8 |
| 폼, 검증 | react-hook-form 7, zod 4 |
| 다국어 | next-intl 4 (쿠키 기준, URL에 언어 없음) |
| 스타일 | Tailwind CSS 4 |
| 알림 | Firebase 12 (FCM 수신) |
| 패키지 매니저 | pnpm (Docker 빌드는 10.15.1) |

HTTP 라이브러리는 따로 쓰지 않는다. 브라우저 표준 `fetch`를 감싼 `src/shared/api/client.ts` 하나로 모든 요청을 보낸다.

## 시작하기

```bash
pnpm install
cp .env.example .env   # 값 채우기
pnpm dev               # http://localhost:3000
```

### 환경 변수

| 키 | 파일 | 설명 |
|---|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | `.env` | 백엔드 주소 + `/api/v1`. 예: `http://localhost:8000/api/v1`. 끝에 `/`는 붙이지 않는다 |
| `FRONT_PORT` | `.env` | Docker 실행 포트 |
| `NEXT_PUBLIC_FIREBASE_*` (API_KEY, AUTH_DOMAIN, PROJECT_ID, STORAGE_BUCKET, MESSAGING_SENDER_ID, APP_ID, VAPID_KEY) | `.env.local` | FCM 알림용. 없으면 알림 등록만 실패하고 앱은 동작한다 |

`NEXT_PUBLIC_`로 시작하는 값은 **빌드할 때 브라우저 코드에 그대로 박힌다.** 그래서 비밀값을 넣으면 안 되고, 값을 바꾸면 다시 빌드해야 한다.

### 자주 쓰는 명령

```bash
pnpm dev             # 개발 서버
pnpm build           # 운영 빌드
pnpm lint            # ESLint
npx tsc --noEmit     # 타입 검사
```

테스트 러너는 아직 없다. 지금은 `pnpm lint`, `npx tsc --noEmit` 통과와 화면에서 직접 확인하는 것이 기준이다.

## 폴더 구조 (Feature-Sliced Design)

```
src/
├── app/        라우트(page, layout). 화면을 조립만 한다
├── widgets/    여러 feature를 묶은 큰 화면 블록 (사이드바, 아티스트 신청 보드)
├── features/   사용자 행동 단위 (목록 조회, 승인/반려, 엑셀 업로드)
├── entities/   도메인 데이터 (타입, zod 스키마, API 함수, endpoint 상수)
└── shared/     도메인을 모르는 공통 코드 (apiClient, UI, i18n, 유틸)
```

import는 위에서 아래로만 한다.

```
app → widgets → features → entities → shared
```

- 같은 층의 다른 slice끼리는 import하지 않는다. 예를 들어 `features/artist-request-list`가 `features/artist-request-moderation`을 직접 쓰면 안 되고, 둘을 합치는 일은 위 층인 `widgets`가 한다.
- `shared`에는 전시, 배너 같은 도메인 이름이 들어오지 않는다.
- 경로는 항상 `@/` alias를 쓴다.

slice 안은 세그먼트로 나눈다.

| 세그먼트 | 넣는 것 | 규칙 |
|---|---|---|
| `ui/` | React 컴포넌트 | 파일명 kebab-case `.tsx` |
| `model/` | 훅, 상태, 타입 | 훅은 `use-*.ts` |
| `api/` | API 함수, `endpoints.ts` | 파일 하나에 함수 하나 |
| `lib/` | 순수 함수, 상수 | React를 쓰지 않는다 |

## API 호출 규칙

요청 흐름은 이렇다.

```
컴포넌트 → features/*/model (React Query 훅) → entities/*/api (API 함수) → shared/api/client.ts → FastAPI
```

- **요청은 `apiClient`로만 보낸다.** 컴포넌트나 훅에서 `fetch`를 직접 부르지 않는다.
- **경로는 `entities/{도메인}/api/endpoints.ts` 상수만 쓴다.** 동적 경로는 함수로 만든다(`detail: (id) => ...`).
- **응답은 zod 스키마로 검증한다.** 타입만 붙여서 응답을 믿지 않는다. 백엔드 응답이 바뀌면 화면 여기저기서 `undefined`가 터지는 대신, 검증 단계에서 바로 실패하게 하려는 것이다.

```ts
export function getArtistRequestDetail(requestId: number, signal?: AbortSignal): Promise<ArtistRequestDetail> {
    return apiClient.get(ARTIST_REQUEST_ENDPOINTS.detail(requestId), { schema: artistRequestDetailSchema, signal });
}
```

`apiClient`가 공통으로 처리하는 것:

| 처리 | 동작 |
|---|---|
| 인증 | 쿠키 기반(`credentials: "include"`) |
| 401 | `auth/web/reissue`로 재발급 후 원래 요청 재시도. 실패하면 `/admin/login?next=...`로 이동. 동시에 여러 요청이 401을 받아도 재발급은 한 번만 보낸다 |
| 4xx/5xx | `ApiError(status, body)`로 던진다. `fetch`는 HTTP 오류에서 실패로 끝나지 않기 때문에 여기서 바꿔 준다 |
| timeout | 10초. React Query가 요청을 취소하면 같이 중단된다 |
| Content-Type | 고정하지 않는다. JSON은 `apiClient`가 직렬화하고, `FormData`는 브라우저가 boundary를 붙인다 |

그래서 호출하는 쪽은 401이나 `response.ok`를 신경 쓰지 않는다.

오류 문구는 백엔드가 준 문구를 그대로 보여 준다. `src/shared/api/error-message.ts`의 `getApiErrorMessage`가 FastAPI 응답(`{ detail: "..." }`, 422 검증 오류)을 읽고, 서버 문구가 없을 때(500, 네트워크 끊김, timeout)만 화면의 기본 문구를 쓴다.

## 상태 관리

| 상태 | 위치 |
|---|---|
| 서버 데이터 (목록, 상세, 등록/수정/삭제) | React Query, `features/*/model/use-*.ts` |
| 목록 필터, 정렬, 페이지 | URL `searchParams`가 기준. zod로 파싱하고 기본값을 명시한다 |
| 폼 | react-hook-form + zod |
| 모달 열림 같은 화면 상태 | `useState` |

- 서버 데이터를 `useState`/`useEffect`로 따로 들고 있지 않는다.
- 등록, 수정, 삭제가 성공하면 관련 queryKey를 invalidate해서 목록을 다시 불러온다.
- 여러 화면이 같은 데이터를 쓰면 `entities`에 `queryOptions`를 두고 공유한다(예: 장르/스타일 `keywordsQueryOptions`). 키가 같아서 요청은 한 번만 나간다.

## 화면 문구 (i18n)

화면에 보이는 문구는 컴포넌트에 직접 쓰지 않고 `src/shared/i18n/messages/ko.json`에 둔다.

```tsx
const t = useTranslations("artistRequest.list");       // 클라이언트, 동기 서버 컴포넌트
const t = await getTranslations("artistRequest.page"); // async 서버 컴포넌트
```

`ko.json` 키는 타입으로 연결되어 있어서, 없는 키를 쓰면 `tsc`에서 걸린다.
언어는 쿠키(`locale`)로 고르고 지금은 `ko`만 있다. 서버에 저장되는 값(예: 국가 이름 `한국`)과 콘솔 진단 문구는 화면 문구가 아니므로 코드에 둔다.

## 보안 기준

- 권한 검사는 백엔드가 한다(관리자 API는 `require_admin`). 프론트에서 버튼을 숨기는 것은 보조 수단이다.
- 사용자가 입력한 URL을 `href`에 넣을 때는 `src/shared/lib/safe-url.ts`의 `toSafeHttpUrl`을 거친다. `javascript:` 같은 주소를 막기 위해서다.
- URL 쿼리(`?status=`, `?error=` 등)는 누구나 바꿀 수 있는 입력이라 zod 허용 목록으로 검사한다. 로그인 실패 `?error=`도 code만 받고 문구는 `ko.json`에서 꺼낸다.
- `NEXT_PUBLIC_` 값은 브라우저에 공개된다. 비밀값을 넣지 않는다.

## 배포 (Docker)

`Dockerfile`은 `deps → builder → staging-stage → production-stage` 순서로 만든다. 실행은 Next.js standalone 출력(`node server.js`, 3000번 포트)이다.

```bash
NEXT_PUBLIC_API_BASE_URL=https://<API 도메인>/api/v1 \
  docker compose -f docker-compose.staging.yml build --no-cache
docker compose -f docker-compose.staging.yml up -d
```

- `NEXT_PUBLIC_API_BASE_URL`은 빌드 인자로 넘긴다. 이미지 안에 그 값이 고정되기 때문에, **배포할 서버의 API 주소로 빌드**해야 한다. 로컬 `.env` 값(`localhost`)으로 빌드하면 브라우저가 사용자 PC의 localhost로 요청한다.
- `docker-compose.yml`에는 build args가 없어서 그대로 빌드하면 실패한다. 서버에서는 staging/production compose 파일을 쓴다.
- `.dockerignore`가 `.env*.local`을 빌드에서 빼기 때문에, Firebase 값은 지금 이미지에 들어가지 않는다(확인 필요: 서버에서 알림을 쓸지 정해지면 build args로 추가).
- 로그인은 백엔드가 진행하고 쿠키를 심는다. 백엔드의 `SUCCESS_REDIRECT_URL`, `FAILURE_REDIRECT_URL`, `GOOGLE_REDIRECT_URI`, CORS 허용 Origin이 프론트 주소와 맞아야 한다.

## 코드 리뷰

PR은 Claude가 한국어로 리뷰한다. 설정은 `.github/workflows/claude-review.yml`에 있고, 이 README의 규칙을 리뷰 기준으로 함께 읽는다.
프론트 필수 10항목(네이밍, FSD 레이어 경계, 상태 소유, API 경계, 타입 안전성, 외부 입력과 보안, 하드코딩과 문구, 컴포넌트 책임, 접근성, 유지보수 비용)을 기준으로 보고, 결과는 PR 코멘트 하나에 머지 판단, 검사 결과, 지적 순서로 남긴다.

## 현재 상태

- 연결된 화면: 로그인(구글), 전시 목록/상세/등록/수정/삭제, 엑셀(xlsx) 일괄 등록, 배너 목록/등록/수정/삭제, 아티스트 신청 심사
- 백엔드 API가 아직 없는 화면: 공지사항, 전시 제안 요청 (메뉴는 있지만 데이터를 불러오지 못한다)
- 장르/스타일 관리(CRUD)는 백엔드 API를 기다리는 중이다
- `pnpm lint`에 예전부터 남아 있는 에러가 있다(`set-state-in-effect` 등). 정리 예정
