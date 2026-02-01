import { City } from "@/types";
import CityCard from "./CityCard";

interface CityCardsGridProps {
  cities: City[];
  viewMode: 'grid' | 'list';
}

export default function CityCardsGrid({ cities, viewMode }: CityCardsGridProps) {
  if (cities.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-2xl font-bold mb-2">검색 결과가 없습니다</h3>
        <p className="text-muted-foreground">
          다른 필터 조건을 시도해보세요
        </p>
      </div>
    );
  }

  return (
    <div
      className={
        viewMode === 'grid'
          ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          : "space-y-4"
      }
    >
      {cities.map((city) => (
        <CityCard key={city.id} city={city} viewMode={viewMode} />
      ))}
    </div>
  );
}
