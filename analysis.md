# K-Nomad 프로젝트 분석 보고서

## 1. 프로젝트 개요

**K-Nomad**는 한국 도시 기반 디지털 노마드 탐색 플랫폼입니다. 원격 근무자와 디지털 노마드가 한국의 다양한 도시를 비교·탐색하고, 생활비, 인터넷 품질, 작업 환경, 커뮤니티 밋업, 실시간 정보 등을 기반으로 최적의 도시를 찾을 수 있도록 돕는 웹 애플리케이션입니다.

### 목적
- 디지털 노마드가 한국 도시에 대한 정보를 쉽게 탐색하고 비교할 수 있도록 지원
- 생활비, 인터넷 속도, 날씨, 대기질 등 실용적인 정보 제공
- 커뮤니티 밋업 및 워크스페이스 정보 제공으로 현지 적응 지원

### 타겟 사용자
- 디지털 노마드
- 원격 근무자
- 위치 독립적인 프리랜서 및 전문가

---

## 2. 기술 스택

### 핵심 프레임워크 & 런타임
- **Next.js 16.1.1** - React 기반 풀스택 프레임워크 (App Router 사용)
- **React 19.2.3** - UI 라이브러리
- **TypeScript 5.9.3** - 타입 안정성

### UI & 스타일링
- **Tailwind CSS 3.4.19** - 유틸리티 우선 CSS 프레임워크
- **shadcn/ui** - 고품질 React 컴포넌트 라이브러리
- **Lucide React 0.562.0** - 아이콘 라이브러리
- **class-variance-authority 0.7.1** - 컴포넌트 변형 관리
- **clsx 2.1.1** - 클래스명 유틸리티
- **tailwind-merge 3.4.0** - CSS 클래스 병합
- **tailwindcss-animate 1.0.7** - 애니메이션 유틸리티

### 백엔드 & 인증
- **Supabase SSR 0.8.0** - 서버 사이드 렌더링 인증
- **Supabase JS 2.89.0** - Supabase 클라이언트 SDK
- **Next.js Middleware** - 라우트 보호를 위한 인증 미들웨어

### 개발 도구
- **Autoprefixer 10.4.23** - CSS 벤더 프리픽스
- **PostCSS 8.5.6** - CSS 변환 도구

---

## 3. 디렉토리 구조

```
F:\03_Claude_Code_Workspace\k-nomard-proto
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx               # 루트 레이아웃
│   │   ├── page.tsx                 # 홈 페이지
│   │   ├── cities/[id]/             # 도시 상세 페이지 (동적 라우팅)
│   │   ├── compare/                 # 도시 비교 페이지
│   │   ├── community/               # 커뮤니티 페이지
│   │   ├── workspace/               # 워크스페이스 목록
│   │   ├── about/                   # 소개 페이지
│   │   ├── login/                   # 로그인 페이지
│   │   ├── signup/                  # 회원가입 페이지
│   │   ├── auth/callback/           # OAuth 콜백 라우트
│   │   ├── actions/                 # 서버 액션 (auth.ts)
│   │   └── globals.css              # 글로벌 스타일
│   ├── components/
│   │   ├── ui/                      # shadcn/ui 컴포넌트
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── input.tsx
│   │   │   ├── select.tsx
│   │   │   ├── checkbox.tsx
│   │   │   ├── label.tsx
│   │   │   └── separator.tsx
│   │   ├── layout/                  # 레이아웃 컴포넌트
│   │   │   ├── Header.tsx           # 네비게이션 헤더
│   │   │   ├── Footer.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── home/                    # 홈페이지 컴포넌트
│   │   │   ├── HeroSection.tsx
│   │   │   ├── SearchBar.tsx
│   │   │   ├── FilterBar.tsx
│   │   │   ├── CityCard.tsx         # 재사용 가능한 도시 카드
│   │   │   ├── CityCardsGrid.tsx
│   │   │   ├── PopularTags.tsx
│   │   │   ├── ThemeCard.tsx
│   │   │   └── RecommendationSection.tsx
│   │   ├── city-detail/             # 도시 상세 페이지 컴포넌트
│   │   │   ├── CityDetailClient.tsx
│   │   │   ├── CityHeader.tsx
│   │   │   ├── CityTags.tsx
│   │   │   ├── StatsCard.tsx
│   │   │   ├── CostBreakdownCard.tsx
│   │   │   ├── WorkspaceSection.tsx
│   │   │   ├── ReviewSection.tsx
│   │   │   ├── MeetupSection.tsx
│   │   │   ├── RealtimeInfoCard.tsx
│   │   │   └── SimilarCities.tsx
│   │   ├── compare/                 # 비교 페이지 컴포넌트
│   │   │   ├── CompareClient.tsx
│   │   │   ├── CitySelector.tsx
│   │   │   ├── SelectedCityCard.tsx
│   │   │   └── ComparisonTable.tsx
│   │   └── shared/                  # 공유 컴포넌트
│   │       ├── MeetupCard.tsx
│   │       ├── ReviewCard.tsx
│   │       └── AirQualityStatus.tsx
│   ├── data/                        # Mock 데이터 및 데이터 페칭
│   │   ├── cities.ts               # 도시 데이터 (20개+ 한국 도시)
│   │   ├── realtime.ts             # 실시간 날씨 & 대기질 데이터
│   │   ├── reviews.ts              # 사용자 리뷰
│   │   ├── meetups.ts              # 커뮤니티 밋업
│   │   ├── workspaces.ts           # 워크스페이스 목록 (카페, 코워킹)
│   │   ├── costBreakdown.ts        # 상세 생활비 분석
│   │   └── themes.ts               # 테마 기반 추천
│   ├── hooks/                       # 커스텀 React 훅
│   │   └── useFilterState.ts       # URL 동기화 필터 상태 관리
│   ├── lib/                         # 유틸리티 함수
│   │   ├── utils.ts                # cn() 클래스명 병합
│   │   ├── formatters.ts           # 포맷팅 유틸리티
│   │   ├── filters.ts              # 필터링 로직
│   │   └── constants.ts            # 앱 상수
│   ├── types/                       # TypeScript 타입 정의
│   │   └── index.ts                # 모든 인터페이스
│   └── utils/                       # Supabase 유틸리티
│       └── supabase/
│           ├── server.ts           # 서버 사이드 Supabase 클라이언트
│           └── client.ts           # 클라이언트 사이드 Supabase 클라이언트
├── public/                          # 정적 자산
├── node_modules/                    # 의존성
├── .claude/                         # Claude AI 설정
├── .next/                           # Next.js 빌드 출력
├── middleware.ts                    # 인증 미들웨어
├── next.config.js                   # Next.js 설정
├── tsconfig.json                    # TypeScript 설정
├── tailwind.config.ts               # Tailwind CSS 설정
├── postcss.config.js                # PostCSS 설정
├── components.json                  # shadcn/ui 설정
└── package.json                     # 의존성 & 스크립트
```

---

## 4. 주요 페이지 및 기능

### 애플리케이션 진입점

#### 루트 레이아웃 (`src/app/layout.tsx`)
- SEO 메타데이터 설정
- 전역 폰트 설정 (Pretendard - 한국어 최적화)
- Header와 Footer로 앱 래핑
- 한국어 설정 (`lang="ko"`)

#### 인증 플로우
- **미들웨어** (`middleware.ts`) - `/login`, `/signup`, `/auth/*` 외 모든 라우트 보호
- **서버 액션** (`src/app/actions/auth.ts`) - 회원가입, 로그인, 로그아웃 처리
- **인증 콜백** (`src/app/auth/callback/route.ts`) - OAuth 콜백 핸들러

### 주요 페이지

| 페이지 | 경로 | 기능 |
|--------|------|------|
| **홈** | `/` | 도시 탐색, 필터링, 검색, 정렬 |
| **도시 상세** | `/cities/[id]` | 상세 도시 정보, 날씨, 대기질, 생활비, 워크스페이스, 리뷰, 밋업 |
| **도시 비교** | `/compare` | 최대 4개 도시 비교 |
| **커뮤니티** | `/community` | 밋업 및 소셜 기능 |
| **워크스페이스** | `/workspace` | 코워킹 스페이스 및 카페 목록 |
| **소개** | `/about` | 서비스 소개 |
| **로그인/회원가입** | `/login`, `/signup` | 인증 페이지 |

---

## 5. 핵심 아키텍처 패턴

### A. 상태 관리 패턴
- **URL 기반 상태**: 필터가 URL 쿼리 파라미터에 저장되어 공유 가능
- **커스텀 훅**: `useFilterState()`로 복잡한 필터 상태를 자동 URL 동기화
- **콜백 기반 업데이트**: `useCallback`으로 세밀한 상태 업데이트

```typescript
// 필터 상태가 URL에 동기화: ?search=...&costMin=...&costMax=...&tags=...
const filterState = useFilterState();
```

### B. 컴포넌트 아키텍처

**관심사 분리**:
- **서버 컴포넌트** (기본) - 페이지 레벨 데이터 페칭
- **클라이언트 컴포넌트** (`'use client'`) - 인터랙티브 기능
  - `HomePage`는 `Suspense`로 컨텐츠 래핑 (스트리밍)
  - `CityDetailClient`, `CompareClient` - 인터랙티브 클라이언트

**재사용 가능한 컴포넌트 구조**:
- 제네릭 `CityCard` 컴포넌트가 그리드 및 리스트 뷰 지원
- 리뷰, 밋업, 대기질 상태를 위한 공유 컴포넌트
- shadcn/ui의 UI 컴포넌트

### C. 데이터 관리

**Mock 데이터 패턴**:
- `src/data/` 디렉토리에 정적 Mock 데이터
- 데이터 조회 및 필터링 함수 제공
- 예시: `getCityById()`, `getRealtimeData()`, `getReviewsByCity()`

**데이터 구조**:
- **City**: 종합 도시 정보 (생활비, 인터넷 속도, 점수, 태그)
- **RealtimeData**: 날씨, 온도, 대기질 지수
- **Meetup**: 참가자 정보가 포함된 커뮤니티 밋업
- **Review**: 사용자 제출 도시 리뷰
- **Workspace**: 카페 및 코워킹 스페이스
- **CostBreakdown**: 항목별 생활비 (음식, 교통, 유틸리티, 엔터테인먼트)

### D. 필터링 & 정렬 시스템

**다각도 필터링**:
- 도시 이름 검색
- 생활비 범위 슬라이더
- 인터넷 속도 임계값
- 날씨 선호도 (따뜻함/서늘함 - 임계값: 5°C)
- 대기질 필터 ("좋음" 등급만 표시)
- 태그 기반 필터링 (OR 로직 - 일치하는 태그 하나라도)

**정렬 옵션**:
- 랭크 (기본 - 종합 점수)
- 평점
- 월 생활비
- 인터넷 속도

**구현**: 순수 함수 (`filterByCostRange()`, `filterByInternetSpeed()` 등)를 `applyAllFilters()`로 조합

### E. 반응형 디자인

**브레이크포인트**:
- 모바일: < 768px
- 태블릿: 768-1024px
- 데스크톱: 1024px+

**레이아웃 패턴**:
- 데스크톱에서 사이드바 (12열 중 4열)
- 모바일에서 메인 콘텐츠 (전체 너비)
- 고정 헤더와 네비게이션
- 그리드/리스트 뷰 토글

### F. 인증 아키텍처

**Supabase 통합**:
- 미들웨어 기반 서버 사이드 인증
- 쿠키 기반 세션 관리
- 미인증 사용자는 로그인 페이지로 리다이렉트
- 공개 인증 페이지 외 모든 라우트 보호

**서버 액션**:
- `signup()`, `login()`, `logout()` - 서버 사이드 인증 작업
- `revalidatePath()`로 캐시 무효화
- 인증 상태 변경 후 리다이렉트

### G. 이미지 처리

**Unsplash 통합**:
- `next.config.js`에 원격 이미지 패턴 설정
- `source.unsplash.com` 및 `images.unsplash.com` 허용
- Next.js 이미지 최적화 활성화
- 도시 카드 호버 시 줌 효과

### H. 타이포그래피 & 로컬라이제이션

**한국어 우선 디자인**:
- Pretendard 폰트 패밀리 (한국어 최적화)
- 모든 UI 라벨이 한국어
- 타임스탬프 ISO 날짜 포맷
- 한국어 메타데이터 및 설명

### I. UI/UX 패턴

**시각적 피드백**:
- 이모지 기반 아이콘 (🇰🇷, 🏙️, 🏖️, 🏝️)
- 별 이모지로 평점 표시 (⭐)
- 날씨 아이콘 (☀️, 🌤️, ☁️)
- 이모지 인디케이터가 있는 대기질 상태

**참여 지표**:
- 아이콘이 있는 좋아요/싫어요 카운터
- 리뷰 수 표시
- 랭킹 배지 (#1, #2 등)
- 점수 배지 (예: ⭐ 4.5)

**인터랙티브 요소**:
- 배지 칩으로 태그 기반 필터링
- 비교 기능 (최대 4개 도시)
- 테마가 포함된 추천 섹션
- 비용 라벨 및 속도 인디케이터

### J. 유사 도시 알고리즘

```typescript
// 현재 도시와 태그를 공유하는 도시 찾기
const similarCities = mockCities
  .filter((c) => c.id !== city.id && c.tags.some((tag) => city.tags.includes(tag)))
  .slice(0, 3);
```

---

## 6. 주요 기능 요약

| 기능 | 구현 | 위치 |
|------|------|------|
| **도시 탐색** | 실시간 필터가 있는 그리드/리스트 | 홈 페이지 + components/home/ |
| **도시 비교** | 2-4개 도시 나란히 비교 | /compare 페이지 |
| **실시간 정보** | 날씨, 온도, 대기질 데이터 | components/city-detail/ |
| **비용 분석** | 월 생활비 + 항목별 분석 | CostBreakdownCard |
| **워크스페이스 찾기** | 도시별 카페 및 코워킹 스페이스 | WorkspaceSection |
| **리뷰 & 평점** | 평점이 포함된 사용자 리뷰 | ReviewSection |
| **커뮤니티 밋업** | 도시별 밋업 목록 | MeetupSection |
| **태그 기반 탐색** | 인기 태그 + 테마 추천 | PopularTags, RecommendationSection |
| **인증** | 미들웨어 보호가 있는 Supabase 인증 | middleware.ts, auth.ts |

---

## 7. 환경 설정

### 필수 환경 변수
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 빌드 & 실행
- **개발**: `npm run dev` (Next.js 개발 서버)
- **프로덕션**: `npm run build` && `npm start`
- **린팅**: `npm run lint`

### TypeScript 설정
- Strict 모드 활성화
- JSX: react-jsx
- Module: esnext
- Path 별칭: `@/*` → `src/*`

---

## 8. 현재 상태 및 향후 과제

### 현재 상태
- ✅ 프로토타입 단계로 Mock 데이터 기반 동작
- ✅ Supabase 인증 구성 완료
- ✅ UI/UX 컴포넌트 완성도 높음
- ✅ 반응형 디자인 구현
- ✅ URL 기반 필터 상태 관리

### 향후 개선 사항
- 🔲 Supabase 데이터베이스 스키마 설계 및 연동
- 🔲 실제 API 엔드포인트 구현 (Mock 데이터 대체)
- 🔲 실시간 날씨 및 대기질 API 연동
- 🔲 사용자 리뷰 및 평점 기능 구현
- 🔲 워크스페이스 등록 및 관리 기능
- 🔲 커뮤니티 밋업 생성 및 참가 기능
- 🔲 사용자 프로필 및 저장된 도시 기능
- 🔲 이미지 업로드 및 관리 시스템
- 🔲 검색 엔진 최적화 (SEO)
- 🔲 성능 최적화 및 캐싱 전략

---

## 9. 결론

K-Nomad는 한국어 최적화와 사용자 경험을 중심으로 잘 설계된 현대적인 디지털 노마드 탐색 플랫폼입니다. Next.js App Router, TypeScript, Tailwind CSS, Supabase 등 최신 기술 스택을 활용하여 확장 가능하고 유지보수하기 쉬운 구조로 구축되었습니다.

현재는 프로토타입 단계이지만, 실제 데이터베이스 연동과 API 구현을 통해 완전한 프로덕션 애플리케이션으로 발전할 수 있는 견고한 기반을 갖추고 있습니다.
