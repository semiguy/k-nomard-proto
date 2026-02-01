import { City } from '@/types';

export const mockCities: City[] = [
  {
    id: 'seoul',
    name: '서울',
    region: '서울특별시',
    imageUrl: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=800&h=600&fit=crop',
    monthlyCost: 2500000,
    likes: 1234,
    dislikes: 56,
    tags: ['#카페많음', '#교통편리', '#문화생활'],
    description: '대한민국의 수도이자 최대 도시',
    emoji: '🏙️',
    budget: '200만원 이상',
    area: '수도권',
    environment: ['도심선호', '카페작업', '코워킹 필수'],
    bestSeason: ['봄', '가을']
  },
  {
    id: 'busan',
    name: '부산',
    region: '부산광역시',
    imageUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop',
    monthlyCost: 1800000,
    likes: 2341,
    dislikes: 32,
    tags: ['#바다근처', '#카페많음', '#가성비'],
    description: '바다와 도시의 조화',
    emoji: '🏖️',
    budget: '100~200만원',
    area: '경상도',
    environment: ['자연친화', '카페작업'],
    bestSeason: ['봄', '여름', '가을']
  },
  {
    id: 'jeju',
    name: '제주시',
    region: '제주특별자치도',
    imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop',
    monthlyCost: 1900000,
    likes: 1987,
    dislikes: 45,
    tags: ['#바다근처', '#조용한', '#자연힐링'],
    description: '자연과 함께하는 섬 생활',
    emoji: '🏝️',
    budget: '100~200만원',
    area: '제주도',
    environment: ['자연친화'],
    bestSeason: ['봄', '가을', '겨울']
  },
  {
    id: 'gangneung',
    name: '강릉',
    region: '강원도',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    monthlyCost: 900000,
    likes: 1456,
    dislikes: 38,
    tags: ['#바다근처', '#카페많음', '#가성비'],
    description: '커피와 바다의 도시',
    emoji: '🌊',
    budget: '100만원 이하',
    area: '강원도',
    environment: ['자연친화', '카페작업'],
    bestSeason: ['여름', '가을']
  },
  {
    id: 'jeonju',
    name: '전주',
    region: '전라북도',
    imageUrl: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800&h=600&fit=crop',
    monthlyCost: 850000,
    likes: 1289,
    dislikes: 29,
    tags: ['#가성비', '#맛집', '#전통문화'],
    description: '한옥마을과 맛집의 도시',
    emoji: '🏛️',
    budget: '100만원 이하',
    area: '전라도',
    environment: ['도심선호'],
    bestSeason: ['봄', '가을']
  },
  {
    id: 'daegu',
    name: '대구',
    region: '대구광역시',
    imageUrl: 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=800&h=600&fit=crop',
    monthlyCost: 1500000,
    likes: 987,
    dislikes: 52,
    tags: ['#가성비', '#교통편리', '#조용한'],
    description: '가성비 좋은 대도시',
    emoji: '🏙️',
    budget: '100~200만원',
    area: '경상도',
    environment: ['도심선호'],
    bestSeason: ['봄', '가을']
  },
  {
    id: 'daejeon',
    name: '대전',
    region: '대전광역시',
    imageUrl: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=800&h=600&fit=crop',
    monthlyCost: 1450000,
    likes: 876,
    dislikes: 41,
    tags: ['#가성비', '#교통편리', '#연구도시'],
    description: '과학과 교통의 중심',
    emoji: '🔬',
    budget: '100~200만원',
    area: '충청도',
    environment: ['도심선호', '코워킹 필수'],
    bestSeason: ['봄', '가을']
  },
  {
    id: 'gwangju',
    name: '광주',
    region: '광주광역시',
    imageUrl: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=600&fit=crop',
    monthlyCost: 1350000,
    likes: 765,
    dislikes: 35,
    tags: ['#가성비', '#맛집', '#예술문화'],
    description: '예술과 맛의 도시',
    emoji: '🎨',
    budget: '100~200만원',
    area: '전라도',
    environment: ['도심선호', '카페작업'],
    bestSeason: ['봄', '가을']
  },
  {
    id: 'suwon',
    name: '수원',
    region: '경기도',
    imageUrl: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=600&fit=crop',
    monthlyCost: 1700000,
    likes: 654,
    dislikes: 48,
    tags: ['#교통편리', '#서울근교', '#역사문화'],
    description: '서울 근교의 역사 도시',
    emoji: '🏰',
    budget: '100~200만원',
    area: '수도권',
    environment: ['도심선호'],
    bestSeason: ['봄', '가을', '겨울']
  }
];

// 도시 ID로 도시 찾기
export const getCityById = (id: string): City | undefined => {
  return mockCities.find(city => city.id === id);
};

// 검색어로 도시 필터링
export const searchCities = (query: string): City[] => {
  const lowerQuery = query.toLowerCase();
  return mockCities.filter(city =>
    city.name.toLowerCase().includes(lowerQuery) ||
    city.region.toLowerCase().includes(lowerQuery)
  );
};

// 정렬 함수 (좋아요 순으로 고정)
export const sortCities = (cities: City[]): City[] => {
  return [...cities].sort((a, b) => b.likes - a.likes);
};
