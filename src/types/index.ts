// 도시 정보 인터페이스
export interface City {
  id: string;
  name: string;                    // 한글 이름
  region: string;                  // 지역 (예: "서울특별시")
  imageUrl: string;                // 이미지 URL
  monthlyCost: number;             // 월 생활비 (원)
  likes: number;
  dislikes: number;
  tags: string[];                  // 예: ["#바다근처", "#카페많음"]
  description: string;
  emoji: string;                   // 예: "🏙️"
  budget: '100만원 이하' | '100~200만원' | '200만원 이상';
  area: '수도권' | '경상도' | '전라도' | '강원도' | '제주도' | '충청도';
  environment: string[];           // 환경 태그: ['자연친화', '도심선호', '카페작업', '코워킹 필수']
  bestSeason: string[];            // 최고 계절: ['봄', '여름', '가을', '겨울']
}

// 필터 상태 인터페이스
export interface FilterState {
  searchQuery: string;
  budget: string | null;           // 예산 필터
  area: string | null;             // 지역 필터
  environment: string[];           // 환경 필터 (복수 선택)
  bestSeason: string[];            // 최고 계절 필터 (복수 선택)
  viewMode: 'grid' | 'list';
}

// URL 쿼리 파라미터 타입
export interface FilterQueryParams {
  search?: string;
  budget?: string;
  area?: string;
  environment?: string;
  bestSeason?: string;
  view?: string;
}
