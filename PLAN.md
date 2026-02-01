# K-Nomad 개선 실행 계획

---

## Phase 1: 불필요한 페이지 삭제 및 네비게이션 정리

### 이전 단계에서 개선할 사항 오버뷰

현재 프로젝트에는 홈페이지, 인증 페이지 외에 도시 상세(`/cities/[id]`), 비교(`/compare`), 커뮤니티(`/community`), 워크스페이스(`/workspace`), 소개(`/about`) 페이지가 존재한다. 이 단계에서는 홈페이지와 인증 관련 페이지만 남기고 나머지를 전부 삭제한다. 네비게이션에서도 삭제된 페이지로 이동하는 링크를 제거하고, 인증 및 프로필 관련 버튼만 남긴다.

### 수정/개선해야 하는 기능

- [ ] `src/app/cities/` 디렉토리 전체 삭제 (도시 상세 페이지)
- [ ] `src/app/compare/` 디렉토리 전체 삭제 (비교 페이지)
- [ ] `src/app/community/` 디렉토리 전체 삭제 (커뮤니티 페이지)
- [ ] `src/app/workspace/` 디렉토리 전체 삭제 (워크스페이스 페이지)
- [ ] `src/app/about/` 디렉토리 전체 삭제 (소개 페이지)
- [ ] `src/components/city-detail/` 디렉토리 전체 삭제 (도시 상세 컴포넌트)
- [ ] `src/components/compare/` 디렉토리 전체 삭제 (비교 컴포넌트)
- [ ] `src/lib/constants.ts`의 `NAV_ITEMS` 배열에서 '홈' 외 다른 페이지 링크 전부 삭제 (현재: 홈, 도시목록, 비교하기, 커뮤니티, 작업공간, About)
- [ ] `src/components/layout/Header.tsx`에서 데스크톱 네비게이션(`<nav>`) 섹션의 페이지 링크 반복 렌더링 제거하고, 인증(로그인/회원가입) 및 프로필 버튼만 남기기
- [ ] `src/components/layout/Footer.tsx`에서 삭제된 페이지로 향하는 링크 정리 (FOOTER_LINKS의 service, community 섹션 정리)
- [ ] `src/lib/constants.ts`의 `FOOTER_LINKS` 객체에서 삭제된 페이지 참조 제거
- [ ] `src/components/home/CityCard.tsx`에서 `<Link href={/cities/${city.id}}>` 래퍼 제거 (도시 상세 페이지가 삭제되므로 카드 클릭 시 페이지 이동 불필요)
- [ ] 삭제된 컴포넌트를 import하는 코드가 있다면 정리

### 작업 완료 후 검증/확인 해야 하는 기능

- [ ] `npm run build` 성공 확인 (빌드 에러 없음)
- [ ] 홈페이지(`/`) 정상 렌더링 확인
- [ ] 로그인 페이지(`/login`) 정상 렌더링 확인
- [ ] 회원가입 페이지(`/signup`) 정상 렌더링 확인
- [ ] 인증 콜백(`/auth/callback`) 라우트 정상 동작 확인
- [ ] Header에 페이지 이동 링크가 없고 로고 + 인증 버튼만 표시되는지 확인
- [ ] Footer에 삭제된 페이지로의 링크가 없는지 확인
- [ ] 삭제된 경로(`/cities/*`, `/compare`, `/community`, `/workspace`, `/about`)로 접근 시 404 반환 확인
- [ ] CityCard 클릭 시 페이지 이동이 발생하지 않는지 확인

---

## Phase 2: 타입 정의 및 데이터 구조 재설계

### 이전 단계에서 개선할 사항 오버뷰

Phase 1에서 불필요한 페이지와 네비게이션이 정리되었다. 이제 새로운 필터 체계(예산, 지역, 환경, 최고 계절)에 맞춰 City 타입과 Mock 데이터를 재설계한다. 기존의 `score`, `internetSpeed`, `workEnvironmentScore`, `rentPrice`, `rank`, `reviewCount`, `nameEn` 등 더 이상 사용하지 않는 필드를 제거하고, 새로운 필터에 해당하는 필드를 추가한다. FilterState 타입도 새 필터 체계에 맞게 재정의한다.

### 수정/개선해야 하는 기능

- [ ] `src/types/index.ts`의 `City` 인터페이스 수정:
  - 제거할 필드: `nameEn`, `rank`, `score`, `internetSpeed`, `workEnvironmentScore`, `rentPrice`, `reviewCount`
  - 추가할 필드:
    - `budget`: `'100만원 이하' | '100~200만원' | '200만원 이상'` (예산 구간)
    - `area`: `'수도권' | '경상도' | '전라도' | '강원도' | '제주도' | '충청도'` (지역 분류)
    - `environment`: `string[]` (환경 태그 배열: `'자연친화'`, `'도심선호'`, `'카페작업'`, `'코워킹 필수'` 중 해당하는 것들)
    - `bestSeason`: `string[]` (최고 계절 배열: `'봄'`, `'여름'`, `'가을'`, `'겨울'` 중 해당하는 것들)
  - 유지할 필드: `id`, `name`, `region`, `imageUrl`, `monthlyCost`, `likes`, `dislikes`, `tags`, `description`, `emoji`
- [ ] `src/types/index.ts`의 `FilterState` 인터페이스 수정:
  - 제거할 필드: `costRange`, `internetSpeed`, `weatherPreference`, `airQualityOnly`, `sortBy` (좋아요 순 고정)
  - 추가할 필드:
    - `budget`: `string | null` (예산 필터)
    - `area`: `string | null` (지역 필터)
    - `environment`: `string[]` (환경 필터, 복수 선택)
    - `bestSeason`: `string[]` (최고 계절 필터, 복수 선택)
  - 유지할 필드: `searchQuery`, `selectedTags`, `viewMode`
- [ ] 더 이상 사용하지 않는 타입 제거: `ThemeRecommendation`, `Workspace`, `CostBreakdown`, `Meetup`, `Review`, `RealtimeData` (관련 페이지 삭제됨)
- [ ] `FilterQueryParams` 타입을 새 필터 체계에 맞게 수정
- [ ] `src/data/cities.ts`의 `mockCities` 배열을 새 City 타입에 맞게 전면 수정:
  - 기존 9개 도시 데이터를 새 필드 구조로 변환
  - 각 도시별로 `budget`, `area`, `environment`, `bestSeason` 값 할당
  - 모든 필터 옵션에 해당하는 도시가 최소 1개 이상 존재하도록 데이터 구성
  - `area` 매핑 예시: 서울/수원 → 수도권, 부산/대구 → 경상도, 전주/광주 → 전라도, 강릉 → 강원도, 제주 → 제주도, 대전 → 충청도
- [ ] `src/data/cities.ts`의 유틸리티 함수(`getCityById`, `getCitiesByTag`, `searchCities`, `sortCities`) 중 불필요한 것 정리
- [ ] 사용하지 않는 데이터 파일 삭제: `src/data/realtime.ts`, `src/data/reviews.ts`, `src/data/meetups.ts`, `src/data/workspaces.ts`, `src/data/costBreakdown.ts`, `src/data/themes.ts`

### 작업 완료 후 검증/확인 해야 하는 기능

- [ ] `npm run build` 성공 확인 (타입 에러 없음)
- [ ] `City` 타입에 `budget`, `area`, `environment`, `bestSeason` 필드가 존재하는지 확인
- [ ] `FilterState` 타입에 새 필터 필드가 반영되었는지 확인
- [ ] 모든 `mockCities` 항목이 새 타입을 만족하는지 확인
- [ ] 예산 필터의 모든 옵션(`100만원 이하`, `100~200만원`, `200만원 이상`)에 해당하는 도시가 각각 1개 이상 존재하는지 확인
- [ ] 지역 필터의 모든 옵션(`수도권`, `경상도`, `전라도`, `강원도`, `제주도`, `충청도`)에 해당하는 도시가 각각 1개 이상 존재하는지 확인
- [ ] 환경 필터의 모든 옵션(`자연친화`, `도심선호`, `카페작업`, `코워킹 필수`)에 해당하는 도시가 각각 1개 이상 존재하는지 확인
- [ ] 최고 계절 필터의 모든 옵션(`봄`, `여름`, `가을`, `겨울`)에 해당하는 도시가 각각 1개 이상 존재하는지 확인
- [ ] 삭제된 데이터 파일(`realtime.ts`, `reviews.ts` 등)을 import하는 코드가 없는지 확인

---

## Phase 3: 필터 시스템 재구현

### 이전 단계에서 개선할 사항 오버뷰

Phase 2에서 타입과 데이터 구조가 새 필터 체계에 맞게 재설계되었다. 이 단계에서는 실제 필터 로직(`filters.ts`), 상수(`constants.ts`), 필터 상태 관리 훅(`useFilterState.ts`), 그리고 필터 UI 컴포넌트(`FilterBar.tsx`)를 새 필터 체계에 맞게 전면 재구현한다. 새로운 필터는 예산(단일 선택), 지역(단일 선택), 환경(복수 선택), 최고 계절(복수 선택) 4가지이며, 정렬은 좋아요 순으로 고정된다.

### 수정/개선해야 하는 기능

- [ ] `src/lib/constants.ts` 수정:
  - `NAV_ITEMS`는 Phase 1에서 이미 정리됨
  - `POPULAR_TAGS` 삭제 (더 이상 태그 기반 필터 사용하지 않음)
  - 기존 `COST_RANGES`, `INTERNET_SPEED_OPTIONS`, `SORT_OPTIONS`, `WEATHER_PREFERENCES`, `WEATHER_TEMP_THRESHOLD` 삭제
  - 새 상수 추가:
    - `BUDGET_OPTIONS`: `['전체', '100만원 이하', '100~200만원', '200만원 이상']`
    - `AREA_OPTIONS`: `['전체', '수도권', '경상도', '전라도', '강원도', '제주도', '충청도']`
    - `ENVIRONMENT_OPTIONS`: `['자연친화', '도심선호', '카페작업', '코워킹 필수']`
    - `SEASON_OPTIONS`: `['봄', '여름', '가을', '겨울']`
- [ ] `src/lib/filters.ts` 전면 수정:
  - 기존 필터 함수 전부 제거: `filterByCostRange`, `filterByInternetSpeed`, `filterByWeatherPreference`, `filterByAirQuality`, `filterByTags`
  - 새 필터 함수 구현:
    - `filterByBudget(cities, budget)` — 예산 구간으로 필터링
    - `filterByArea(cities, area)` — 지역으로 필터링
    - `filterByEnvironment(cities, environments)` — 환경 태그로 필터링 (OR 연산: 선택한 환경 중 하나라도 포함)
    - `filterBySeason(cities, seasons)` — 최고 계절로 필터링 (OR 연산: 선택한 계절 중 하나라도 포함)
  - `applyAllFilters` 함수를 새 필터로 재구현 (realtimeData 파라미터 제거)
  - `sortCities` 함수를 좋아요(likes) 내림차순 정렬로 단순화
  - `filterStateToQueryParams`, `queryParamsToFilterState` 함수를 새 FilterState에 맞게 수정
- [ ] `src/hooks/useFilterState.ts` 수정:
  - `DEFAULT_FILTER_STATE`를 새 필터 체계에 맞게 변경
  - 기존 setter 함수 제거: `setCostRange`, `setInternetSpeed`, `setWeatherPreference`, `setAirQualityOnly`, `toggleTag`, `setSortBy`
  - 새 setter 함수 추가:
    - `setBudget(budget: string | null)`
    - `setArea(area: string | null)`
    - `toggleEnvironment(env: string)` — 환경 태그 토글
    - `toggleSeason(season: string)` — 계절 토글
  - `setViewMode`, `setSearchQuery`, `resetFilters` 유지
- [ ] `src/components/home/FilterBar.tsx` 전면 재구현:
  - 4개 필터 UI 렌더링:
    - **예산**: Select 드롭다운 (단일 선택: 전체, 100만원 이하, 100~200만원, 200만원 이상)
    - **지역**: Select 드롭다운 (단일 선택: 전체, 수도권, 경상도, 전라도, 강원도, 제주도, 충청도)
    - **환경**: Checkbox 그룹 (복수 선택: 자연친화, 도심선호, 카페작업, 코워킹 필수)
    - **최고 계절**: Checkbox 그룹 (복수 선택: 봄, 여름, 가을, 겨울)
  - 결과 개수 표시 및 초기화 버튼 유지
  - 뷰 모드 토글(그리드/리스트) 유지
  - props 인터페이스를 새 필터에 맞게 변경

### 작업 완료 후 검증/확인 해야 하는 기능

- [ ] `npm run build` 성공 확인
- [ ] 예산 필터 선택 시 해당 예산 구간의 도시만 표시되는지 확인
- [ ] 지역 필터 선택 시 해당 지역의 도시만 표시되는지 확인
- [ ] 환경 필터 복수 선택 시 OR 연산으로 필터링되는지 확인
- [ ] 최고 계절 필터 복수 선택 시 OR 연산으로 필터링되는지 확인
- [ ] 여러 필터 동시 적용 시 AND 연산으로 동작하는지 확인
- [ ] 필터 초기화 버튼 클릭 시 모든 필터가 초기 상태로 돌아가는지 확인
- [ ] 필터 상태가 URL 쿼리 파라미터에 동기화되는지 확인
- [ ] 뷰 모드 토글(그리드/리스트) 정상 동작 확인
- [ ] 도시 목록이 좋아요 내림차순으로 정렬되는지 확인

---

## Phase 4: 카드 UI 재구성 및 좋아요/싫어요 기능 구현

### 이전 단계에서 개선할 사항 오버뷰

Phase 3에서 필터 시스템이 새 체계로 재구현되었다. 이 단계에서는 CityCard 컴포넌트를 재설계하여 새 필터에 해당하는 정보(예산, 지역, 환경, 최고 계절)를 Key-Value 형태로 표시하고, 별점 평점을 제거한 뒤 좋아요/싫어요 버튼을 인터랙티브하게 구현한다. 또한 홈페이지의 제목과 레이아웃을 정리한다.

### 수정/개선해야 하는 기능

- [ ] `src/components/home/CityCard.tsx` 전면 재구성:
  - **삭제할 요소**:
    - `<Link>` 래퍼 제거 (Phase 1에서 이미 처리되었어야 하나, 남아있다면 제거)
    - 별점/score 배지 제거 (`⭐ {city.score.toFixed(1)}`)
    - 인터넷 속도 표시 제거
    - 작업환경 점수 표시 제거
    - 실시간 데이터(날씨, 대기질) 표시 제거
    - 리뷰 카운트(`MessageCircle`) 표시 제거
    - 랭크 배지(`#{city.rank}`) 제거
  - **추가할 요소** — Key-Value 형태로 도시 정보 표시:
    - `예산`: `{city.budget}` (예: "100~200만원")
    - `지역`: `{city.area}` (예: "수도권")
    - `환경`: `{city.environment.join(', ')}` (예: "카페작업, 도심선호")
    - `최고 계절`: `{city.bestSeason.join(', ')}` (예: "봄, 가을")
  - **좋아요/싫어요 버튼 인터랙티브 구현**:
    - 컴포넌트를 `'use client'`로 변경
    - `useState`로 좋아요/싫어요 상태 관리: `likeStatus: 'none' | 'liked' | 'disliked'`
    - `useState`로 좋아요/싫어요 카운트 관리: `likeCount`, `dislikeCount` (초기값은 city 데이터에서 가져옴)
    - 좋아요 버튼 클릭 시:
      - 현재 `none` → `liked`로 변경, likeCount +1
      - 현재 `liked` → `none`으로 변경(토글), likeCount -1
      - 현재 `disliked` → `liked`로 변경, likeCount +1, dislikeCount -1
    - 싫어요 버튼 클릭 시:
      - 현재 `none` → `disliked`로 변경, dislikeCount +1
      - 현재 `disliked` → `none`으로 변경(토글), dislikeCount -1
      - 현재 `liked` → `disliked`로 변경, dislikeCount +1, likeCount -1
    - 좋아요 상태에 따라 아이콘 색상 변경:
      - `liked`: ThumbsUp 아이콘을 파란색(`text-blue-500`)으로, fill 적용
      - `disliked`: ThumbsDown 아이콘을 빨간색(`text-red-500`)으로, fill 적용
      - `none`: 기본 색상(회색)
    - 버튼 클릭 시 이벤트 버블링 방지 (`e.stopPropagation()`)
  - **리스트 뷰**에도 동일한 변경 적용
- [ ] `src/components/home/HeroSection.tsx` 수정:
  - "TOP 추천 도시" 같은 제목이 있다면 관련 텍스트 확인 및 수정
- [ ] `src/app/page.tsx` (홈페이지) 수정:
  - 도시 목록 섹션 제목을 **"도시 리스트"**로 변경
  - `RecommendationSection` 제거 (테마 추천 섹션 불필요)
  - `Sidebar` 제거 (관련 페이지가 삭제되어 사이드바 불필요)
  - 기존 12칸 그리드 레이아웃을 전체 너비로 변경
  - realtimeData 관련 코드 제거
  - 정렬을 좋아요(likes) 내림차순으로 고정
- [ ] `src/components/home/PopularTags.tsx` 삭제 (태그 기반 필터 제거됨)
- [ ] `src/components/home/ThemeCard.tsx` 삭제 (테마 추천 제거됨)
- [ ] `src/components/home/RecommendationSection.tsx` 삭제
- [ ] `src/components/layout/Sidebar.tsx` 삭제 (관련 콘텐츠 없음)
- [ ] `src/components/shared/` 디렉토리 삭제 (MeetupCard, ReviewCard, AirQualityStatus 불필요)
- [ ] `src/lib/formatters.ts`에서 사용하지 않는 함수 제거 (`getCostLabel`, `getInternetSpeedIcon`, `getAQIEmoji` 등)

### 작업 완료 후 검증/확인 해야 하는 기능

- [ ] `npm run build` 성공 확인
- [ ] CityCard에 예산, 지역, 환경, 최고 계절이 Key-Value 형태로 표시되는지 확인
- [ ] CityCard에 별점/score가 표시되지 않는지 확인
- [ ] CityCard에 인터넷 속도, 작업환경 점수, 실시간 데이터가 표시되지 않는지 확인
- [ ] 좋아요 버튼 클릭 시 아이콘이 파란색으로 변경되고 카운트가 +1 되는지 확인
- [ ] 좋아요 버튼 재클릭 시 아이콘이 기본색으로 돌아가고 카운트가 -1 되는지 확인
- [ ] 싫어요 버튼 클릭 시 아이콘이 빨간색으로 변경되고 카운트가 +1 되는지 확인
- [ ] 좋아요 상태에서 싫어요 클릭 시 좋아요 해제 + 싫어요 활성화되는지 확인
- [ ] 그리드 뷰와 리스트 뷰 모두에서 카드가 정상 표시되는지 확인
- [ ] 도시 목록 제목이 "도시 리스트"로 표시되는지 확인
- [ ] 도시가 좋아요 내림차순으로 정렬되는지 확인
- [ ] 사이드바와 추천 섹션이 제거되고 전체 너비 레이아웃인지 확인
- [ ] CityCard 클릭 시 페이지 이동이 없는지 확인 (좋아요/싫어요 버튼만 클릭 가능)

---

## Phase 5: 최종 정리 및 검증

### 이전 단계에서 개선할 사항 오버뷰

Phase 1~4를 통해 페이지 구조, 데이터 모델, 필터 시스템, 카드 UI가 모두 재구성되었다. 이 단계에서는 사용되지 않는 코드, 파일, import, 의존성을 최종 정리하고, 전체 애플리케이션이 정상 동작하는지 종합 검증한다.

### 수정/개선해야 하는 기능

- [ ] 프로젝트 전체에서 사용되지 않는 import 문 정리
- [ ] 사용되지 않는 컴포넌트 파일이 남아있는지 확인하고 삭제
- [ ] `src/data/` 디렉토리에서 `cities.ts` 외 불필요한 파일이 남아있는지 확인
- [ ] `src/types/index.ts`에서 사용되지 않는 타입이 남아있는지 확인
- [ ] `src/lib/formatters.ts`에서 사용되지 않는 포맷터 함수 정리
- [ ] `src/lib/constants.ts`에서 사용되지 않는 상수 정리
- [ ] `src/components/home/SearchBar.tsx`가 남아있다면 HeroSection에서 사용 여부 확인, 미사용 시 삭제
- [ ] `middleware.ts`에서 삭제된 경로에 대한 불필요한 예외 처리 정리
- [ ] `package.json`의 사용하지 않는 의존성 확인 (단, 삭제는 신중하게)
- [ ] 콘솔 에러 및 경고 확인하여 수정

### 작업 완료 후 검증/확인 해야 하는 기능

- [ ] `npm run build` 성공 확인 (에러 및 경고 0)
- [ ] `npm run lint` 통과 확인
- [ ] 홈페이지(`/`) 전체 기능 종합 테스트:
  - [ ] 페이지 로드 시 모든 도시가 좋아요 내림차순으로 표시됨
  - [ ] "도시 리스트" 제목 표시됨
  - [ ] 예산 필터 동작 확인
  - [ ] 지역 필터 동작 확인
  - [ ] 환경 필터(복수 선택) 동작 확인
  - [ ] 최고 계절 필터(복수 선택) 동작 확인
  - [ ] 필터 조합 동작 확인 (AND 연산)
  - [ ] 필터 초기화 동작 확인
  - [ ] 검색 기능 동작 확인
  - [ ] 그리드/리스트 뷰 토글 동작 확인
  - [ ] 좋아요 버튼 클릭 → 파란색 아이콘 + 카운트 변경
  - [ ] 싫어요 버튼 클릭 → 빨간색 아이콘 + 카운트 변경
  - [ ] 좋아요 ↔ 싫어요 전환 동작 확인
  - [ ] 카드에 예산/지역/환경/최고 계절 Key-Value 표시됨
- [ ] 로그인 페이지(`/login`) 정상 렌더링 확인
- [ ] 회원가입 페이지(`/signup`) 정상 렌더링 확인
- [ ] Header에 로고 + 인증 버튼만 표시됨
- [ ] 모바일 반응형 레이아웃 정상 동작 확인
- [ ] URL 필터 파라미터 동기화 확인 (필터 변경 → URL 변경 → 새로고침 시 필터 유지)
- [ ] 삭제된 경로 접근 시 404 반환 확인
