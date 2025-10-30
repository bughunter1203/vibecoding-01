"use client";

import { useRouter } from "next/navigation";
import { getDiaryDetailUrl } from "@/commons/constants/url";

/**
 * Diaries Card Routing Hook
 * - 일기 카드 클릭 시 상세페이지로 이동
 * - url.ts의 getDiaryDetailUrl 활용
 */
export function useCardRouting() {
  const router = useRouter();

  /**
   * 일기 카드 클릭 핸들러
   * @param id 일기 ID
   */
  const handleCardClick = (id: number) => {
    const url = getDiaryDetailUrl(id);
    router.push(url);
  };

  return {
    handleCardClick,
  };
}
