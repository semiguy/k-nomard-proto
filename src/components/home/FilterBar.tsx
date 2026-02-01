"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { BUDGET_OPTIONS, AREA_OPTIONS, ENVIRONMENT_OPTIONS, SEASON_OPTIONS } from "@/lib/constants";
import { Grid3x3, List, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FilterState } from "@/types";

interface FilterBarProps {
  totalCities: number;
  filters: FilterState;
  onBudgetChange: (budget: string | null) => void;
  onAreaChange: (area: string | null) => void;
  onEnvironmentToggle: (env: string) => void;
  onSeasonToggle: (season: string) => void;
  onViewModeChange: (mode: FilterState['viewMode']) => void;
  onResetFilters: () => void;
}

export default function FilterBar({
  totalCities,
  filters,
  onBudgetChange,
  onAreaChange,
  onEnvironmentToggle,
  onSeasonToggle,
  onViewModeChange,
  onResetFilters,
}: FilterBarProps) {
  return (
    <div className="bg-card border rounded-lg p-4 space-y-4">
      {/* Top Row - Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Budget Filter */}
        <div>
          <Label className="text-xs text-muted-foreground mb-1 block">💵 예산</Label>
          <Select
            value={filters.budget || '전체'}
            onValueChange={(value) => {
              onBudgetChange(value === '전체' ? null : value);
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="전체" />
            </SelectTrigger>
            <SelectContent>
              {BUDGET_OPTIONS.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Area Filter */}
        <div>
          <Label className="text-xs text-muted-foreground mb-1 block">🗺️ 지역</Label>
          <Select
            value={filters.area || '전체'}
            onValueChange={(value) => {
              onAreaChange(value === '전체' ? null : value);
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="전체" />
            </SelectTrigger>
            <SelectContent>
              {AREA_OPTIONS.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Environment Filter */}
        <div>
          <Label className="text-xs text-muted-foreground mb-1 block">🌳 환경</Label>
          <div className="space-y-2">
            {ENVIRONMENT_OPTIONS.map((env) => (
              <div key={env} className="flex items-center space-x-2">
                <Checkbox
                  id={`env-${env}`}
                  checked={filters.environment.includes(env)}
                  onCheckedChange={() => onEnvironmentToggle(env)}
                />
                <Label htmlFor={`env-${env}`} className="text-sm cursor-pointer">
                  {env}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Season Filter */}
        <div>
          <Label className="text-xs text-muted-foreground mb-1 block">🍂 최고 계절</Label>
          <div className="space-y-2">
            {SEASON_OPTIONS.map((season) => (
              <div key={season} className="flex items-center space-x-2">
                <Checkbox
                  id={`season-${season}`}
                  checked={filters.bestSeason.includes(season)}
                  onCheckedChange={() => onSeasonToggle(season)}
                />
                <Label htmlFor={`season-${season}`} className="text-sm cursor-pointer">
                  {season}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row - Results, Reset, and View Mode */}
      <div className="flex items-center justify-between pt-2 border-t">
        <div className="flex items-center space-x-4">
          <div className="text-sm text-muted-foreground">
            총 <span className="font-bold text-foreground">{totalCities}개</span> 도시
          </div>

          {/* Reset Filters Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onResetFilters}
            className="h-8"
          >
            <X className="h-4 w-4 mr-1" />
            초기화
          </Button>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">뷰:</span>
          <Button
            variant={filters.viewMode === "grid" ? "default" : "ghost"}
            size="icon"
            onClick={() => onViewModeChange("grid")}
          >
            <Grid3x3 className="h-4 w-4" />
          </Button>
          <Button
            variant={filters.viewMode === "list" ? "default" : "ghost"}
            size="icon"
            onClick={() => onViewModeChange("list")}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
