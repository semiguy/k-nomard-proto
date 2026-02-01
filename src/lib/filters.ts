import { City, FilterState, FilterQueryParams } from '@/types';

// 검색어 필터
export function filterBySearch(cities: City[], query: string): City[] {
  if (!query.trim()) return cities;
  const lowerQuery = query.toLowerCase();
  return cities.filter(
    (city) =>
      city.name.toLowerCase().includes(lowerQuery) ||
      city.region.toLowerCase().includes(lowerQuery)
  );
}

// 예산 필터
export function filterByBudget(cities: City[], budget: string | null): City[] {
  if (!budget || budget === '전체') return cities;
  return cities.filter((city) => city.budget === budget);
}

// 지역 필터
export function filterByArea(cities: City[], area: string | null): City[] {
  if (!area || area === '전체') return cities;
  return cities.filter((city) => city.area === area);
}

// 환경 필터 (OR 연산: 선택한 환경 중 하나라도 포함)
export function filterByEnvironment(cities: City[], environments: string[]): City[] {
  if (environments.length === 0) return cities;
  return cities.filter((city) =>
    environments.some((env) => city.environment.includes(env))
  );
}

// 최고 계절 필터 (OR 연산: 선택한 계절 중 하나라도 포함)
export function filterBySeason(cities: City[], seasons: string[]): City[] {
  if (seasons.length === 0) return cities;
  return cities.filter((city) =>
    seasons.some((season) => city.bestSeason.includes(season))
  );
}

// 모든 필터 적용 (AND 연산)
export function applyAllFilters(
  cities: City[],
  filters: FilterState
): City[] {
  let filtered = cities;

  // 검색어 필터
  filtered = filterBySearch(filtered, filters.searchQuery);

  // 예산 필터
  filtered = filterByBudget(filtered, filters.budget);

  // 지역 필터
  filtered = filterByArea(filtered, filters.area);

  // 환경 필터
  filtered = filterByEnvironment(filtered, filters.environment);

  // 최고 계절 필터
  filtered = filterBySeason(filtered, filters.bestSeason);

  return filtered;
}

// 정렬 함수 (좋아요 내림차순 고정)
export function sortCities(cities: City[]): City[] {
  return [...cities].sort((a, b) => b.likes - a.likes);
}

// FilterState를 URL 쿼리로 변환
export function filterStateToQueryParams(
  filters: FilterState
): FilterQueryParams {
  const params: FilterQueryParams = {};

  if (filters.searchQuery) params.search = filters.searchQuery;
  if (filters.budget && filters.budget !== '전체') params.budget = filters.budget;
  if (filters.area && filters.area !== '전체') params.area = filters.area;
  if (filters.environment.length > 0) params.environment = filters.environment.join(',');
  if (filters.bestSeason.length > 0) params.bestSeason = filters.bestSeason.join(',');
  if (filters.viewMode !== 'grid') params.view = filters.viewMode;

  return params;
}

// URL 쿼리를 FilterState로 변환
export function queryParamsToFilterState(
  params: URLSearchParams
): FilterState {
  const environment = params.get('environment');
  const bestSeason = params.get('bestSeason');
  const view = params.get('view');

  return {
    searchQuery: params.get('search') || '',
    budget: params.get('budget') || null,
    area: params.get('area') || null,
    environment: environment ? environment.split(',') : [],
    bestSeason: bestSeason ? bestSeason.split(',') : [],
    viewMode: view === 'list' ? 'list' : 'grid',
  };
}
