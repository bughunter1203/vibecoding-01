"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { useEffect, useRef } from "react";

/**
 * Dog API 응답 타입
 */
interface DogApiResponse {
  message: string[];
  status: string;
}

/**
 * 강아지 사진 API 호출
 */
const fetchDogImages = async (count: number = 6): Promise<string[]> => {
  const response = await fetch(`https://dog.ceo/api/breeds/image/random/${count}`);

  if (!response.ok) {
    throw new Error("Failed to fetch dog images");
  }

  const data: DogApiResponse = await response.json();
  return data.message;
};

/**
 * Pictures Binding Hook
 * - Dog API로 강아지 사진 조회
 * - 무한스크롤 지원 (마지막 2개 남았을 때 추가 로드)
 * - @tanstack/react-query 사용
 */
export function useBinding() {
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useInfiniteQuery({
    queryKey: ["dogImages"],
    queryFn: () => fetchDogImages(6),
    initialPageParam: 1,
    getNextPageParam: (_lastPage, allPages) => allPages.length + 1,
  });

  // 모든 페이지의 이미지를 하나의 배열로 합치기
  const images = data?.pages.flat() ?? [];

  // 무한스크롤 Intersection Observer 설정
  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, [fetchNextPage, hasNextPage, images.length, isFetchingNextPage]);

  return {
    images,
    isLoading,
    isError,
    isFetchingNextPage,
    loadMoreRef,
  };
}
