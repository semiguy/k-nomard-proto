"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, ThumbsUp, ThumbsDown } from "lucide-react";
import { getCityById } from "@/data/cities";
import { formatCurrency } from "@/lib/formatters";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type LikeStatus = 'none' | 'liked' | 'disliked';

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function CityDetailPage({ params }: PageProps) {
  const router = useRouter();
  const { id } = use(params);
  const city = getCityById(id);

  // 404 처리
  if (!city) {
    notFound();
  }

  // 좋아요/싫어요 상태 관리
  const [likeStatus, setLikeStatus] = useState<LikeStatus>('none');
  const [likeCount, setLikeCount] = useState(city.likes);
  const [dislikeCount, setDislikeCount] = useState(city.dislikes);

  const handleLikeClick = () => {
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

  const handleDislikeClick = () => {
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

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky 인터랙션 바 */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          {/* 뒤로가기 버튼 */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.back()}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>뒤로가기</span>
          </Button>

          {/* 좋아요/싫어요 버튼 */}
          <div className="flex items-center space-x-2">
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
        </div>
      </div>

      {/* 히어로 섹션 */}
      <div className="relative h-[400px] md:h-[500px] overflow-hidden">
        <Image
          src={city.imageUrl}
          alt={city.name}
          fill
          priority
          className="object-cover"
        />
        {/* 어두운 오버레이 */}
        <div className="absolute inset-0 bg-black/40" />

        {/* 텍스트 오버레이 */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 flex items-center space-x-3">
            <span>{city.emoji}</span>
            <span>{city.name}</span>
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-2">
            {city.region}
          </p>
          <p className="text-sm md:text-base lg:text-lg text-white/80 max-w-2xl">
            {city.description}
          </p>
        </div>
      </div>

      {/* 상세 정보 섹션 */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1. 예산 카드 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-lg">
                <span>💵</span>
                <span>예산</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{city.budget}</p>
            </CardContent>
          </Card>

          {/* 2. 지역 카드 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-lg">
                <span>🗺️</span>
                <span>지역</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{city.area}</p>
            </CardContent>
          </Card>

          {/* 3. 월 생활비 카드 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-lg">
                <span>💰</span>
                <span>월 생활비</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{formatCurrency(city.monthlyCost)}</p>
            </CardContent>
          </Card>

          {/* 4. 환경 카드 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-lg">
                <span>🌳</span>
                <span>환경</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {city.environment.map((env) => (
                  <Badge key={env} variant="secondary">
                    {env}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 5. 최고 계절 카드 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-lg">
                <span>🍂</span>
                <span>최고 계절</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {city.bestSeason.map((season) => (
                  <Badge key={season} variant="secondary">
                    {season}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 6. 태그 카드 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-lg">
                <span>#️⃣</span>
                <span>태그</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {city.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
