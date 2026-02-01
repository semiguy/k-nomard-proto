"use client";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
        <Input
          type="text"
          placeholder="어떤 도시를 찾고 계신가요?"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="pl-12 pr-4 py-6 text-lg"
        />
      </div>
    </div>
  );
}
