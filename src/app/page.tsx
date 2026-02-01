'use client';

import { useMemo, Suspense } from 'react';
import HeroSection from "@/components/home/HeroSection";
import FilterBar from "@/components/home/FilterBar";
import CityCardsGrid from "@/components/home/CityCardsGrid";
import { mockCities } from "@/data/cities";
import { useFilterState } from "@/hooks/useFilterState";
import { applyAllFilters, sortCities } from "@/lib/filters";

function HomePageContent() {
  const filterState = useFilterState();
  const cities = mockCities;

  // 필터링 및 정렬된 도시 목록
  const filteredAndSortedCities = useMemo(() => {
    const filtered = applyAllFilters(cities, filterState.filters);
    return sortCities(filtered);
  }, [cities, filterState.filters]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection
        searchQuery={filterState.filters.searchQuery}
        onSearch={filterState.setSearchQuery}
      />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Filter Bar */}
        <FilterBar
          totalCities={filteredAndSortedCities.length}
          filters={filterState.filters}
          onBudgetChange={filterState.setBudget}
          onAreaChange={filterState.setArea}
          onEnvironmentToggle={filterState.toggleEnvironment}
          onSeasonToggle={filterState.toggleSeason}
          onViewModeChange={filterState.setViewMode}
          onResetFilters={filterState.resetFilters}
        />

        {/* 도시 리스트 */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">도시 리스트</h2>
          <CityCardsGrid
            cities={filteredAndSortedCities}
            viewMode={filterState.filters.viewMode}
          />
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background flex items-center justify-center">로딩 중...</div>}>
      <HomePageContent />
    </Suspense>
  );
}
