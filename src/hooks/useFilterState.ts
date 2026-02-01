'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { FilterState } from '@/types';
import {
  filterStateToQueryParams,
  queryParamsToFilterState,
} from '@/lib/filters';

const DEFAULT_FILTER_STATE: FilterState = {
  searchQuery: '',
  budget: null,
  area: null,
  environment: [],
  bestSeason: [],
  viewMode: 'grid',
};

export function useFilterState() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const isInitialMount = useRef(true);

  // URL에서 초기 상태 로드
  const [filters, setFilters] = useState<FilterState>(() => {
    if (searchParams) {
      return queryParamsToFilterState(searchParams);
    }
    return DEFAULT_FILTER_STATE;
  });

  // URL 동기화 - filters가 변경될 때마다 실행
  useEffect(() => {
    // 초기 마운트 시에는 URL 업데이트 스킵
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    const params = filterStateToQueryParams(filters);
    const queryString = new URLSearchParams(params as any).toString();
    const newURL = queryString ? `${pathname}?${queryString}` : pathname;
    router.push(newURL, { scroll: false });
  }, [filters, pathname, router]);

  // 필터 업데이트 함수들
  const setSearchQuery = useCallback((query: string) => {
    setFilters((prev) => ({ ...prev, searchQuery: query }));
  }, []);

  const setBudget = useCallback((budget: string | null) => {
    setFilters((prev) => ({ ...prev, budget }));
  }, []);

  const setArea = useCallback((area: string | null) => {
    setFilters((prev) => ({ ...prev, area }));
  }, []);

  const toggleEnvironment = useCallback((env: string) => {
    setFilters((prev) => {
      const newEnvironment = prev.environment.includes(env)
        ? prev.environment.filter((e) => e !== env)
        : [...prev.environment, env];
      return { ...prev, environment: newEnvironment };
    });
  }, []);

  const toggleSeason = useCallback((season: string) => {
    setFilters((prev) => {
      const newBestSeason = prev.bestSeason.includes(season)
        ? prev.bestSeason.filter((s) => s !== season)
        : [...prev.bestSeason, season];
      return { ...prev, bestSeason: newBestSeason };
    });
  }, []);

  const setViewMode = useCallback((mode: FilterState['viewMode']) => {
    setFilters((prev) => ({ ...prev, viewMode: mode }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTER_STATE);
  }, []);

  return {
    filters,
    setSearchQuery,
    setBudget,
    setArea,
    toggleEnvironment,
    toggleSeason,
    setViewMode,
    resetFilters,
  };
}
