"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { City } from "@/types";
import { formatCurrency } from "@/lib/formatters";
import { ThumbsUp, ThumbsDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CityCardProps {
  city: City;
  viewMode?: 'grid' | 'list';
}

type LikeStatus = 'none' | 'liked' | 'disliked';

export default function CityCard({ city, viewMode = 'grid' }: CityCardProps) {
  const [likeStatus, setLikeStatus] = useState<LikeStatus>('none');
  const [likeCount, setLikeCount] = useState(city.likes);
  const [dislikeCount, setDislikeCount] = useState(city.dislikes);

  const handleLikeClick = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (likeStatus === 'none') {
      // none → liked
      setLikeStatus('liked');
      setLikeCount(prev => prev + 1);
    } else if (likeStatus === 'liked') {
      // liked → none (토글)
      setLikeStatus('none');
      setLikeCount(prev => prev - 1);
    } else if (likeStatus === 'disliked') {
      // disliked → liked
      setLikeStatus('liked');
      setLikeCount(prev => prev + 1);
      setDislikeCount(prev => prev - 1);
    }
  };

  const handleDislikeClick = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (likeStatus === 'none') {
      // none → disliked
      setLikeStatus('disliked');
      setDislikeCount(prev => prev + 1);
    } else if (likeStatus === 'disliked') {
      // disliked → none (토글)
      setLikeStatus('none');
      setDislikeCount(prev => prev - 1);
    } else if (likeStatus === 'liked') {
      // liked → disliked
      setLikeStatus('disliked');
      setDislikeCount(prev => prev + 1);
      setLikeCount(prev => prev - 1);
    }
  };

  // List View
  if (viewMode === 'list') {
    return (
      <Link href={`/cities/${city.id}`} className="hover:opacity-95 transition-opacity">
        <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer">
          <div className="flex">
            {/* Left: Image */}
            <div className="relative w-48 h-32 flex-shrink-0">
              <Image
                src={city.imageUrl}
                alt={city.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Right: Content */}
            <CardContent className="flex-1 p-4 flex items-center justify-between">
              {/* Left Section: Info */}
              <div className="flex-1">
                <h3 className="text-lg font-bold flex items-center space-x-2 mb-1">
                  <span>{city.emoji}</span>
                  <span>{city.name}</span>
                </h3>
                <p className="text-sm text-muted-foreground mb-2">{city.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {city.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Right Section: Key Info */}
              <div className="flex space-x-6 text-sm">
                <div className="text-center">
                  <p className="text-muted-foreground text-xs mb-1">예산</p>
                  <p className="font-bold">{city.budget}</p>
                </div>
                <div className="text-center">
                  <p className="text-muted-foreground text-xs mb-1">지역</p>
                  <p className="font-bold">{city.area}</p>
                </div>
                <div className="text-center">
                  <p className="text-muted-foreground text-xs mb-1">환경</p>
                  <p className="font-bold text-xs">{city.environment.join(', ')}</p>
                </div>
                <div className="text-center">
                  <p className="text-muted-foreground text-xs mb-1">최고 계절</p>
                  <p className="font-bold text-xs">{city.bestSeason.join(', ')}</p>
                </div>
              </div>
            </CardContent>
          </div>
        </Card>
      </Link>
    );
  }

  // Grid View (default)
  return (
    <Link href={`/cities/${city.id}`} className="hover:opacity-95 transition-opacity">
      <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer">
        {/* City Image */}
        <div className="relative h-48 overflow-hidden">
          <Image
            src={city.imageUrl}
            alt={city.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        <CardContent className="p-4 space-y-3">
          {/* City Name */}
          <div>
            <h3 className="text-xl font-bold flex items-center space-x-2">
              <span>{city.emoji}</span>
              <span>{city.name}</span>
            </h3>
            <p className="text-sm text-muted-foreground">{city.description}</p>
          </div>

          {/* Key Metrics - Key-Value 형태 */}
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">💵 예산</span>
              <span className="font-bold">{city.budget}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">🗺️ 지역</span>
              <span className="font-bold">{city.area}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">🌳 환경</span>
              <span className="font-bold text-xs">{city.environment.join(', ')}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">🍂 최고 계절</span>
              <span className="font-bold text-xs">{city.bestSeason.join(', ')}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">💰 월 생활비</span>
              <span className="font-bold">{formatCurrency(city.monthlyCost)}</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1">
            {city.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>

          {/* 좋아요/싫어요 버튼 */}
          <div className="flex items-center justify-between pt-2 border-t">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLikeClick}
              className={`flex items-center space-x-1 ${
                likeStatus === 'liked' ? 'text-blue-500' : 'text-muted-foreground'
              }`}
            >
              <ThumbsUp
                className={`h-4 w-4 ${likeStatus === 'liked' ? 'fill-current' : ''}`}
              />
              <span>{likeCount}</span>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={handleDislikeClick}
              className={`flex items-center space-x-1 ${
                likeStatus === 'disliked' ? 'text-red-500' : 'text-muted-foreground'
              }`}
            >
              <ThumbsDown
                className={`h-4 w-4 ${likeStatus === 'disliked' ? 'fill-current' : ''}`}
              />
              <span>{dislikeCount}</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
