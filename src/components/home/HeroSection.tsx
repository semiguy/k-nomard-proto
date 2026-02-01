import SearchBar from "./SearchBar";
import { mockCities } from "@/data/cities";

interface HeroSectionProps {
  searchQuery: string;
  onSearch: (query: string) => void;
}

export default function HeroSection({
  searchQuery,
  onSearch,
}: HeroSectionProps) {
  const cityCount = mockCities.length;

  return (
    <section className="relative bg-gradient-to-b from-slate-50 to-background py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            🏙️ 대한민국에서 노마드로
            <br />
            살기 좋은 도시를 찾아보세요
          </h1>

          {/* Statistics */}
          <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm md:text-base text-muted-foreground">
            <div className="flex items-center space-x-2">
              <span>📍</span>
              <span>{cityCount}개 도시</span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mb-8">
            <SearchBar value={searchQuery} onChange={onSearch} />
          </div>
        </div>
      </div>
    </section>
  );
}
