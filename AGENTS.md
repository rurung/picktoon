# AGENTS.md

이 파일은 Codex / Cursor Background Agent / Claude Code 등이 작업 시작 시 자동으로 읽는 영구 컨텍스트입니다.
모든 작업은 이 문서의 규칙을 우선합니다.

---

## 0. 프로젝트 정체성

**서비스명:** PickToon (서브타이틀: Lab)
**한 줄 정의:** 이미 만들어진 웹게임을 소개하고, 각 게임 URL로 바로 연결하는 웹게임 카탈로그/런처
**현재 단계:** MVP — 두근두근 클럽을 첫 소개 작품으로 등록
**도메인:** picktoon.app (메인), picktoon.kr (리다이렉트)

**핵심 차별점:**
- 게임 본체를 플랫폼 안에서 직접 구현하지 않는다.
- 작품 목록/상세에서 소개만 제공하고, 플레이는 업로드된 외부 웹게임 URL로 이동한다.
- "감성 콘텐츠 플랫폼" 톤 — 무거운 게임 런처가 아니라 웹툰/스토리 소개 페이지 결.

---

## 1. 기술 스택

### 코어
- **Next.js 14+** (App Router)
- **React 18+ / TypeScript** (strict 모드)
- **Tailwind CSS**
- **zod** — 런타임 검증 (작품 메타데이터, 폼)
- **shadcn/ui + Radix + lucide-react** — 컴포넌트/아이콘
- **next-themes** — 다크모드

### 백엔드 (Phase 3+)
- **Supabase** (Auth + Database + Storage)
- **Toss Payments** — 결제

### 인증 방향
- 자체 아이디/비밀번호 회원가입은 만들지 않는다.
- 로그인은 소셜 로그인만 제공한다: 카카오 / 네이버 / Google.
- 기술적으로는 OAuth 2.0 / OpenID Connect(OIDC) 기반 인증으로 본다.
- 직접 OAuth 플로우를 모두 구현하기보다 Supabase Auth 같은 인증 관리 서비스를 우선 검토한다.
- 소셜 로그인 성공은 "사용자 식별"일 뿐이며, 관리자/업로더 권한은 PickToon DB에서 별도로 판단한다.
- 초기에는 일반 방문자가 로그인 없이 목록/상세/외부 게임 이동을 할 수 있게 둔다.
- 로그인은 작품 등록/수정 같은 관리자/업로더 기능이 필요해질 때 실제 연동한다.

### 운영
- **Sentry** — 에러 추적
- **PostHog** — 분석
- **Vercel** — 호스팅

### 패키지 매니저
- **pnpm 전용.** npm/yarn 명령어 절대 사용 금지.

---

## 2. 파일 구조

```
/app
  /page.tsx                       # 메인
  /works/[id]/page.tsx            # 작품 상세
  /me/page.tsx                    # 내 추억들 (로그인 후)
  /login/page.tsx
  /support/{terms,privacy,refund,youth}/page.tsx
/components
  /works                          # 작품 카드/목록/상세 컴포넌트
  /ui                             # shadcn/ui 기반
  /layout                         # 헤더/푸터/네비
/lib
  /works                          # 작품 메타데이터, 외부 플레이 URL
  /storage                        # localStorage 추상화
  /supabase                       # 클라이언트
  /utils
/public/works/[id]                # 작품별 정적 에셋
```

---

## 3. 코딩 컨벤션

### TypeScript
- `strict: true` 유지
- `any` 사용 금지 — 정 필요하면 `unknown` 후 type narrowing
- 함수 시그니처에 명시적 타입
- 디스크리미네이티드 유니온 적극 활용 (작품 상태, 결제 상태 등)

### React / Next.js
- **Server Component 기본**. 인터랙션 필요할 때만 Client Component (`"use client"`)
- 데이터 페칭은 Server Component 또는 Route Handler에서
- 작품 목록/상세는 ISR로 캐시
- 작품 상세는 ISR/정적 생성 우선
- 메타데이터는 `generateMetadata` 사용 (OG 이미지 동적 생성)

### 스타일링
- Tailwind 디자인 토큰 우선 (arbitrary value 남용 금지)
- 컬러 토큰:
  ```
  --color-bg:       #FFFDF9
  --color-surface:  #FFFFFF
  --color-ink:      #0F172A
  --color-primary:  #F472B6
  --color-accent:   #C084FC
  --color-muted:    #94A3B8
  ```
- 다크모드 토큰 별도
- 폰트: Pretendard → Noto Sans KR fallback

### 상태 관리
- 서버 상태: TanStack Query (Phase 3부터)
- 클라이언트 전역 상태: 필요한 경우에만 추가
- 폼: react-hook-form + zod

### 폼
- 모든 폼에 zod 스키마
- 에러 메시지는 한국어

---

## 4. 절대 하지 말 것 (Hard No List)

> 아래 항목은 어떤 이유로도 위반 금지. 위반 시 작업 중단.

1. **레이아웃 코드 무단 변형 금지** ⭐  
   이미 작성된 컴포넌트의 마크업/Tailwind 클래스를 작업 외 목적으로 수정하지 않는다. 레이아웃 변경이 필요하면 별도 PR로 분리하고 명시적으로 허가받는다.

2. **자동 커밋 금지**  
   변경사항은 항상 diff로 제시. 사람 검수 통과 후에만 커밋. `--force` 푸시 금지.

3. **main 브랜치 직접 푸시 금지**  
   feature 브랜치 → PR → 리뷰 → 머지. PR description에 변경 의도 / 영향 범위 / 테스트 항목 명시.

4. **신규 의존성 무단 추가 금지**  
   새 패키지가 필요하면 이름·용도·대안 검토를 먼저 제시하고 승인 대기.

5. **게임 본체 구현 금지**  
   PickToon은 웹게임을 직접 만드는 프로젝트가 아니다. 에이전트는 작품 소개/목록/링크/업로드 관리 UI만 만든다.

6. **시크릿/키 클라이언트 코드 노출 금지**  
   Toss 시크릿 키, Supabase Service Role Key 등은 서버 라우트에만. `NEXT_PUBLIC_` 접두사 함부로 붙이지 않기.

7. **zod 검증 우회 금지**  
   외부 입력(작품 메타데이터, API 응답, 폼 데이터)은 반드시 zod 통과 후 사용.

8. **광고/추적 임의 추가 금지**  
   스펙에 명시된 PostHog / Sentry 외에 어떤 분석 도구·광고 SDK도 추가하지 않는다.

9. **localStorage에 민감 정보 저장 금지**  
   인증 토큰, 업로드 권한, 관리자 상태 등은 절대 localStorage에 두지 않는다.

10. **모바일 테스트 생략 금지**  
    모든 UI 작업은 360px / 414px / 768px 뷰포트에서 확인. 데스크탑만 보고 완료 처리 금지.

11. **업로드 자산 경계 유지**  
    게임 본체 파일과 관리용 권한 정보는 공개 코드에 직접 넣지 않는다. 정적 커버/썸네일만 public에 둔다.

12. **임의 컴포넌트 분해/재구성 금지**  
    "정리하기 좋아서" 기존 컴포넌트를 분리하거나 통합하지 않는다. 리팩토링은 별도 작업 항목으로 명시될 때만.

---

## 5. 작업 진행 원칙

### 시작 전
- 작업 범위가 모호하면 멈추고 질문한다. 추측 금지.
- 영향받는 파일을 먼저 나열하고 시작한다.

### 진행 중
- 작은 PR을 선호 (한 PR = 한 목적)
- 디자인 트레이드오프는 명시적으로 드러낸다
- 레이아웃/스타일을 건드리면 별도로 플래그

### 완료 전 자체 점검
- `pnpm typecheck` 통과
- `pnpm lint` 통과
- `pnpm test` (관련 테스트가 있다면) 통과
- 모바일 뷰포트 확인
- 변경 파일 목록과 변경 이유 요약 제시

### 불확실할 때
- 멈추고 묻는다
- 두 가지 접근이 가능하면 양쪽 트레이드오프를 제시

---

## 6. 한국 시장 컨텍스트

- **UI 언어:** 한국어 우선. 코드 주석은 한/영 모두 가능.
- **결제:** Toss Payments (KRW)
- **인증:** 소셜 로그인 전용. 카카오/네이버/Google 순으로 고려하되, 구현 시작은 설정이 단순한 Google부터 붙이는 것을 선호.
- **법규 표시:** 사업자등록번호, 통신판매업 신고번호, 청소년보호책임자 등 푸터 필수 (Phase 3)
- **디지털 콘텐츠 환불:** 청약철회 예외 명시 (이용 시점 기준)

### 권장 인증 데이터 모델 (Phase 3+)

```
auth.users
  - Supabase Auth가 관리

profiles
  - id = auth.users.id
  - display_name
  - avatar_url
  - role: user | creator | admin
  - created_at

works
  - id
  - title
  - description
  - cover_image_url
  - play_url
  - status
  - created_by
```

권한 판단 원칙:
- OAuth provider가 관리자 여부를 결정하지 않는다.
- PickToon 내부 DB의 `profiles.role` 또는 별도 권한 테이블로 관리자/업로더 권한을 판단한다.
- 인증 토큰, provider access token, 관리자 상태는 localStorage에 저장하지 않는다.

권장 도입 순서:
1. 로그인 모달 UI 확정
2. Supabase 프로젝트 생성
3. Google OAuth 먼저 연결
4. 카카오/네이버 OAuth 추가
5. `/auth/callback` 라우트 추가
6. 로그인 상태 표시
7. `profiles` 테이블과 role 기반 권한 추가
8. 작품 등록/수정 관리자 화면 추가

---

## 7. 현재 Phase

**Phase 1** — 카탈로그 MVP (목표: 두근두근 클럽 소개 페이지에서 업로드된 웹게임 URL로 이동 가능하게)
- 진행 중인 작업은 `/docs/CURRENT_PHASE.md` 참조

---

## 8. 참고 문서

- `/docs/SPEC_v3.md` — 전체 스펙
- `/docs/PROMPT_PLAYBOOK.md` — 사용자가 에이전트에게 작업 지시할 때 쓰는 템플릿
- `/lib/works` — 작품 메타데이터와 외부 플레이 URL
